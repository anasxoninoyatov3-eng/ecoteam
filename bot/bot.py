"""EcoTeam — Telegram-бот эко-челленджа по уборке (aiogram 3, SQLite).

Настройки берутся из переменных окружения или файла .env рядом с bot.py:
    BOT_TOKEN         — токен от @BotFather
    ADMIN_ID          — числовые Telegram ID модераторов через запятую (узнать: команда /id)
    ADMIN_USERNAMES   — username модераторов через запятую, без @ (по умолчанию: mbnotoday).
                        Такому админу бот сможет писать после того, как он нажмёт /start.
"""

import asyncio
import json
import logging
import os
import re
import secrets
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from html import escape
from pathlib import Path

from aiogram import BaseMiddleware, Bot, Dispatcher, F, Router
from aiogram.client.default import DefaultBotProperties
from aiogram.enums import ChatType, ParseMode
from aiogram.exceptions import TelegramAPIError
from aiogram.filters import Command, CommandStart, StateFilter
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.fsm.storage.base import BaseStorage, StorageKey
from aiogram.types import (
    CallbackQuery,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    InputMediaPhoto,
    KeyboardButton,
    Message,
    ReplyKeyboardMarkup,
    ReplyKeyboardRemove,
)

# ────────────────────────────── Настройки ──────────────────────────────

BASE_DIR = Path(__file__).resolve().parent
GOAL = 3  # подтверждённых уборок до сертификата
DEFAULT_ADMIN_USERNAMES = "mbnotoday"

BTN_REPORT = "🌱 Отправить отчет об уборке"
BTN_PROGRESS = "📊 Мой прогресс"
BTN_LOCATION = "📍 Отправить мою геопозицию"
BTN_CANCEL = "❌ Отмена"

REGIONS = [
    "г. Ташкент", "Ташкентская область", "Андижан", "Бухара", "Фергана", "Джизак",
    "Наманган", "Навои", "Кашкадарья", "Каракалпакстан", "Самарканд", "Сырдарья",
    "Сурхандарья", "Хорезм",
]

log = logging.getLogger("ecoteam")


# ────────────────────────────── База данных ──────────────────────────────

class Database:
    def __init__(self, path: Path | str):
        self.conn = sqlite3.connect(path)
        self.conn.row_factory = sqlite3.Row
        with self.conn:
            self.conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id             INTEGER PRIMARY KEY,          -- Telegram ID
                    username       TEXT,
                    full_name      TEXT NOT NULL,
                    region         TEXT NOT NULL,
                    approved       INTEGER NOT NULL DEFAULT 0,
                    certificate_id TEXT UNIQUE,
                    created_at     TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS reports (
                    id            INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id       INTEGER NOT NULL REFERENCES users(id),
                    latitude      REAL NOT NULL,
                    longitude     REAL NOT NULL,
                    before_photo  TEXT NOT NULL,
                    before_uid    TEXT NOT NULL,
                    after_photo   TEXT NOT NULL,
                    after_uid     TEXT NOT NULL,
                    started_at    TEXT NOT NULL,
                    finished_at   TEXT NOT NULL,
                    status        TEXT NOT NULL DEFAULT 'pending',  -- pending/approved/rejected
                    reviewed_at   TEXT
                );
                CREATE TABLE IF NOT EXISTS admins (
                    id INTEGER PRIMARY KEY           -- Telegram ID админа, найденного по username
                );
                CREATE TABLE IF NOT EXISTS fsm (
                    key   TEXT PRIMARY KEY,
                    state TEXT,
                    data  TEXT NOT NULL DEFAULT '{}'
                );
                """
            )

    def _one(self, sql: str, *args):
        with closing(self.conn.execute(sql, args)) as cur:
            return cur.fetchone()

    def _all(self, sql: str, *args):
        with closing(self.conn.execute(sql, args)) as cur:
            return cur.fetchall()

    def user(self, user_id: int):
        return self._one("SELECT * FROM users WHERE id = ?", user_id)

    def save_user(self, user_id: int, username: str | None, full_name: str, region: str):
        with self.conn:
            self.conn.execute(
                """INSERT INTO users (id, username, full_name, region, created_at)
                   VALUES (?, ?, ?, ?, ?)
                   ON CONFLICT(id) DO UPDATE SET
                       username = excluded.username,
                       full_name = excluded.full_name,
                       region = excluded.region""",
                (user_id, username, full_name, region, now_iso()),
            )

    def set_username(self, user_id: int, username: str | None):
        with self.conn:
            self.conn.execute("UPDATE users SET username = ? WHERE id = ?", (username, user_id))

    def admin_ids(self) -> set[int]:
        return {row["id"] for row in self._all("SELECT id FROM admins")}

    def add_admin(self, user_id: int):
        with self.conn:
            self.conn.execute("INSERT OR IGNORE INTO admins (id) VALUES (?)", (user_id,))

    def add_report(self, **fields) -> int:
        columns = ", ".join(fields)
        marks = ", ".join("?" * len(fields))
        with self.conn:
            cur = self.conn.execute(
                f"INSERT INTO reports ({columns}) VALUES ({marks})", tuple(fields.values())
            )
        return cur.lastrowid

    def report(self, report_id: int):
        return self._one("SELECT * FROM reports WHERE id = ?", report_id)

    def pending_reports(self):
        return self._all("SELECT * FROM reports WHERE status = 'pending' ORDER BY id")

    def has_pending(self, user_id: int) -> bool:
        return self._one(
            "SELECT 1 FROM reports WHERE user_id = ? AND status = 'pending'", user_id
        ) is not None

    def photo_used(self, unique_id: str) -> bool:
        """Фото из уже отправленного (не отклонённого) отчёта повторно не принимаем."""
        return self._one(
            "SELECT 1 FROM reports WHERE status != 'rejected' AND (before_uid = ? OR after_uid = ?)",
            unique_id, unique_id,
        ) is not None

    def review(self, report_id: int, approve: bool):
        """Меняет статус отчёта один раз. Возвращает (user, новый_сертификат) или None."""
        with self.conn:
            cur = self.conn.execute(
                "UPDATE reports SET status = ?, reviewed_at = ? WHERE id = ? AND status = 'pending'",
                ("approved" if approve else "rejected", now_iso(), report_id),
            )
            if cur.rowcount == 0:
                return None  # уже проверен (двойное нажатие) или не существует

            user_id = self.report(report_id)["user_id"]
            certificate = None
            if approve:
                self.conn.execute("UPDATE users SET approved = approved + 1 WHERE id = ?", (user_id,))
                user = self.user(user_id)
                if user["approved"] >= GOAL and not user["certificate_id"]:
                    certificate = f"ECO-{datetime.now().year}-{secrets.token_hex(4).upper()}"
                    self.conn.execute(
                        "UPDATE users SET certificate_id = ? WHERE id = ?", (certificate, user_id)
                    )
        return self.user(user_id), certificate


class Admins:
    """Модераторы: по числовому ID из .env и по username (ID запоминается, когда админ пишет боту)."""

    def __init__(self, db: Database, ids: set[int], usernames: set[str]):
        self.db = db
        self.ids = ids
        self.usernames = usernames

    def is_admin(self, user) -> bool:
        if user.id in self.ids or user.id in self.db.admin_ids():
            return True
        if user.username and user.username.lower() in self.usernames:
            self.db.add_admin(user.id)  # запоминаем ID, чтобы бот мог писать админу первым
            return True
        return False

    def all_ids(self) -> set[int]:
        return self.ids | self.db.admin_ids()


class SQLiteStorage(BaseStorage):
    """Хранит FSM в той же базе: уборка длится долго, перезапуск бота не должен сбивать шаг."""

    def __init__(self, db: Database):
        self.db = db

    @staticmethod
    def _key(key: StorageKey) -> str:
        return f"{key.bot_id}:{key.chat_id}:{key.user_id}"

    def _write(self, key: StorageKey, column: str, value):
        with self.db.conn:
            self.db.conn.execute(
                f"""INSERT INTO fsm (key, {column}) VALUES (?, ?)
                    ON CONFLICT(key) DO UPDATE SET {column} = excluded.{column}""",
                (self._key(key), value),
            )

    async def set_state(self, key: StorageKey, state=None):
        self._write(key, "state", state.state if isinstance(state, State) else state)

    async def get_state(self, key: StorageKey):
        row = self.db._one("SELECT state FROM fsm WHERE key = ?", self._key(key))
        return row["state"] if row else None

    async def set_data(self, key: StorageKey, data):
        self._write(key, "data", json.dumps(dict(data), ensure_ascii=False))

    async def get_data(self, key: StorageKey):
        row = self.db._one("SELECT data FROM fsm WHERE key = ?", self._key(key))
        return json.loads(row["data"]) if row else {}

    async def close(self):
        pass


# ────────────────────────────── Утилиты и клавиатуры ──────────────────────────────

def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def format_duration(start: str, end: str) -> str:
    total = int((datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds())
    hours, rest = divmod(max(total, 0), 3600)
    minutes, seconds = divmod(rest, 60)
    if hours:
        return f"{hours} ч {minutes} мин"
    if minutes:
        return f"{minutes} мин {seconds} сек"
    return f"{seconds} сек"


def clean_name(text: str) -> str | None:
    """Имя и фамилия: минимум два слова из букв (кириллица/латиница, апострофы, дефис)."""
    name = " ".join(text.split())
    if not 3 <= len(name) <= 60:
        return None
    words = name.split(" ")
    pattern = re.compile(r"^[^\W\d_](?:[^\W\d_]|['’ʻʼ`‘-])*$")
    if len(words) < 2 or not all(pattern.match(w) for w in words):
        return None
    return name


def keyboard(*rows) -> ReplyKeyboardMarkup:
    return ReplyKeyboardMarkup(keyboard=list(rows), resize_keyboard=True)


MAIN_MENU = keyboard([KeyboardButton(text=BTN_REPORT)], [KeyboardButton(text=BTN_PROGRESS)])
CANCEL_MENU = keyboard([KeyboardButton(text=BTN_CANCEL)])
LOCATION_MENU = keyboard(
    [KeyboardButton(text=BTN_LOCATION, request_location=True)],
    [KeyboardButton(text=BTN_CANCEL)],
)

REGION_MENU = InlineKeyboardMarkup(
    inline_keyboard=[
        [InlineKeyboardButton(text=REGIONS[i], callback_data=f"region:{i}")
         for i in range(row, min(row + 2, len(REGIONS)))]
        for row in range(0, len(REGIONS), 2)
    ]
)


def review_keyboard(report_id: int) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(inline_keyboard=[[
        InlineKeyboardButton(text="✅ Принять", callback_data=f"review:{report_id}:ok"),
        InlineKeyboardButton(text="❌ Отклонить", callback_data=f"review:{report_id}:no"),
    ]])


# ────────────────────────────── Состояния FSM ──────────────────────────────

class Registration(StatesGroup):
    name = State()
    region = State()


class Report(StatesGroup):
    location = State()
    before = State()
    after = State()


router = Router()
router.message.filter(F.chat.type == ChatType.PRIVATE)


class PhotoForwardMiddleware(BaseMiddleware):
    """Каждое фото, присланное боту, дублируется всем админам (не мешая обычной обработке)."""

    async def __call__(self, handler, event: Message, data):
        admins: Admins = data["admins"]
        user = event.from_user
        # is_admin() заодно запоминает ID админа, найденного по username
        if user and not admins.is_admin(user) and event.photo:
            await forward_photo_to_admins(event, admins)
        return await handler(event, data)


async def forward_photo_to_admins(message: Message, admins: Admins):
    user = message.from_user
    username = f"@{user.username}" if user.username else "нет"
    caption = (
        f"📷 Фото от <a href=\"tg://user?id={user.id}\">{escape(user.full_name)}</a>\n"
        f"Username: {escape(username)}, ID: <code>{user.id}</code>"
    )
    if message.caption:
        caption += f"\n\n{escape(message.caption)}"[:700]
    for admin_id in admins.all_ids():
        try:
            await message.bot.send_photo(admin_id, message.photo[-1].file_id, caption=caption)
        except TelegramAPIError:
            log.warning("Не удалось переслать фото админу %s (он ещё не нажал /start?)", admin_id)


router.message.outer_middleware(PhotoForwardMiddleware())


# ────────────────────────────── Команды и регистрация ──────────────────────────────

@router.message(CommandStart())
async def cmd_start(message: Message, state: FSMContext, db: Database):
    await state.clear()
    user = db.user(message.from_user.id)
    if user:
        db.set_username(user["id"], message.from_user.username)
        await message.answer(f"С возвращением, {escape(user['full_name'])}! 🌿", reply_markup=MAIN_MENU)
        return
    await ask_name(message, state)


@router.message(Command("edit"))
async def cmd_edit(message: Message, state: FSMContext):
    """Исправить имя или регион (например, после опечатки)."""
    await state.clear()
    await ask_name(message, state)


async def ask_name(message: Message, state: FSMContext):
    await state.set_state(Registration.name)
    await message.answer(
        "Привет! Это эко-челлендж EcoTeam 🇺🇿\n\n"
        "Напишите <b>имя и фамилию</b> — они будут на сертификате.",
        reply_markup=ReplyKeyboardRemove(),
    )


@router.message(Command("id"))
async def cmd_id(message: Message):
    await message.answer(f"Ваш Telegram ID: <code>{message.from_user.id}</code>")


@router.message(Command("pending"))
async def cmd_pending(message: Message, db: Database, admins: Admins):
    """Админу: заново прислать все непроверенные отчёты."""
    if not admins.is_admin(message.from_user):
        return
    reports = db.pending_reports()
    if not reports:
        await message.answer("Непроверенных отчётов нет 🎉")
        return
    for report in reports:
        await send_to_admin(message.bot, db, message.from_user.id, report["id"])


@router.message(Registration.name, F.text)
async def reg_name(message: Message, state: FSMContext):
    name = clean_name(message.text)
    if not name:
        await message.answer("Нужны имя и фамилия буквами, например: <b>Азиза Каримова</b>")
        return
    await state.update_data(full_name=name)
    await state.set_state(Registration.region)
    await message.answer("Выберите ваш регион:", reply_markup=REGION_MENU)


@router.message(Registration.name)
async def reg_name_wrong(message: Message):
    await message.answer("Напишите имя и фамилию текстом.")


@router.callback_query(Registration.region, F.data.startswith("region:"))
async def reg_region(callback: CallbackQuery, state: FSMContext, db: Database):
    region = REGIONS[int(callback.data.split(":")[1])]
    full_name = (await state.get_data())["full_name"]
    db.save_user(callback.from_user.id, callback.from_user.username, full_name, region)
    await state.clear()
    await callback.answer()
    await callback.message.edit_text(f"Регион: <b>{escape(region)}</b>")
    await callback.message.answer(
        f"Готово, {escape(full_name)}! Уберите {GOAL} территории — и получите сертификат.",
        reply_markup=MAIN_MENU,
    )


@router.message(Registration.region)
async def reg_region_wrong(message: Message):
    await message.answer("Выберите регион кнопкой:", reply_markup=REGION_MENU)


# ────────────────────────────── Главное меню ──────────────────────────────

@router.message(F.text == BTN_CANCEL)
async def cancel(message: Message, state: FSMContext, db: Database):
    await state.clear()
    if db.user(message.from_user.id):
        await message.answer("Отменено.", reply_markup=MAIN_MENU)
    else:
        await message.answer("Отменено. Нажмите /start, чтобы зарегистрироваться.",
                             reply_markup=ReplyKeyboardRemove())


@router.message(StateFilter(None), F.text == BTN_PROGRESS)
async def progress(message: Message, db: Database):
    user = db.user(message.from_user.id)
    if not user:
        await message.answer("Сначала зарегистрируйтесь: /start")
        return
    done = user["approved"]
    bar = "🟩" * min(done, GOAL) + "⬜" * max(GOAL - done, 0)
    text = (f"<b>{escape(user['full_name'])}</b>, {escape(user['region'])}\n"
            f"Подтверждённых уборок: <b>{done}</b>\n{bar}")
    if user["certificate_id"]:
        text += f"\n\n🏆 Сертификат готов. ID: <code>{user['certificate_id']}</code>"
    else:
        text += f"\n\nДо сертификата осталось: {GOAL - done}"
    if db.has_pending(user["id"]):
        text += "\n⏳ Один отчёт сейчас на проверке."
    await message.answer(text, reply_markup=MAIN_MENU)


@router.message(StateFilter(None), F.text == BTN_REPORT)
async def report_start(message: Message, state: FSMContext, db: Database):
    user_id = message.from_user.id
    if not db.user(user_id):
        await message.answer("Сначала зарегистрируйтесь: /start")
        return
    if db.has_pending(user_id):
        await message.answer("⏳ Ваш прошлый отчёт ещё на проверке. Дождитесь решения.")
        return
    await state.set_data({})
    await state.set_state(Report.location)
    await message.answer(
        "<b>Шаг 1 из 3.</b> Встаньте на месте уборки и нажмите кнопку "
        f"«{BTN_LOCATION}».\n\nВключите GPS на телефоне. Точка с карты не принимается. "
        "(В Telegram Desktop эта кнопка не работает — нужен телефон.)",
        reply_markup=LOCATION_MENU,
    )


# ────────────────────────────── Шаг 1: геопозиция ──────────────────────────────

def location_error(message: Message) -> str | None:
    """Отсекает всё, что видно как «не моя текущая позиция».

    Ограничение Telegram: Bot API не сообщает, нажата ли кнопка request_location.
    Обычную точку, выбранную на карте через «скрепку», бот отличить не может —
    поэтому окончательное решение принимает модератор по фото и координатам.
    """
    if message.forward_origin:
        return "Пересланная геопозиция не принимается."
    if message.venue:
        return "Выбранное на карте место не принимается."
    if message.via_bot:
        return "Геопозиция через другого бота не принимается."
    if not message.location:
        return "Нужна геопозиция."
    if message.location.live_period:
        return "Трансляция геопозиции не подходит."
    return None


@router.message(Report.location)
async def report_location(message: Message, state: FSMContext):
    error = location_error(message)
    if error:
        await message.answer(f"⚠️ {error}\nНажмите кнопку «{BTN_LOCATION}».", reply_markup=LOCATION_MENU)
        return
    await state.update_data(
        latitude=message.location.latitude, longitude=message.location.longitude
    )
    await state.set_state(Report.before)
    await message.answer(
        "✅ Место записано.\n\n<b>Шаг 2 из 3.</b> Пришлите фото <b>«ДО»</b> уборки. "
        "Запомните ракурс — фото «ПОСЛЕ» нужно сделать с той же точки.",
        reply_markup=CANCEL_MENU,
    )


# ────────────────────────────── Шаги 2 и 3: фото ──────────────────────────────

def photo_error(message: Message, db: Database) -> str | None:
    if not message.photo:
        return "Пришлите именно фото (не файл и не видео)."
    if message.forward_origin:
        return "Пересланные фото не принимаются."
    if message.via_bot:
        return "Фото через другого бота не принимается."
    if message.media_group_id:
        return "Пришлите одно фото, не альбом."
    if db.photo_used(message.photo[-1].file_unique_id):
        return "Это фото уже было в другом отчёте."
    return None


@router.message(Report.before)
async def report_before(message: Message, state: FSMContext, db: Database):
    error = photo_error(message, db)
    if error:
        await message.answer(f"⚠️ {error}")
        return
    photo = message.photo[-1]  # самое большое разрешение
    await state.update_data(
        before_photo=photo.file_id,
        before_uid=photo.file_unique_id,
        started_at=message.date.isoformat(),
    )
    await state.set_state(Report.after)
    await message.answer(
        "⏱ Время пошло! Приступайте к уборке.\n\n"
        "<b>Шаг 3 из 3.</b> Когда закончите, пришлите фото <b>«ПОСЛЕ»</b> с того же ракурса."
    )


@router.message(Report.after)
async def report_after(message: Message, state: FSMContext, db: Database, admins: Admins):
    error = photo_error(message, db)
    data = await state.get_data()
    if not error and message.photo[-1].file_unique_id == data["before_uid"]:
        error = "Это то же самое фото «ДО»."
    if error:
        await message.answer(f"⚠️ {error}")
        return

    photo = message.photo[-1]
    await state.clear()
    report_id = db.add_report(
        user_id=message.from_user.id,
        after_photo=photo.file_id,
        after_uid=photo.file_unique_id,
        finished_at=message.date.isoformat(),
        **data,
    )
    db.set_username(message.from_user.id, message.from_user.username)
    await message.answer("📨 Отчёт отправлен на проверку. Спасибо!", reply_markup=MAIN_MENU)

    for admin_id in admins.all_ids():
        try:
            await send_to_admin(message.bot, db, admin_id, report_id)
        except TelegramAPIError:
            # Отчёт уже в базе: админ получит его командой /pending
            log.exception("Не удалось отправить отчёт %s админу %s", report_id, admin_id)


# ────────────────────────────── Модерация ──────────────────────────────

async def send_to_admin(bot: Bot, db: Database, admin_id: int, report_id: int):
    report = db.report(report_id)
    user = db.user(report["user_id"])
    lat, lon = report["latitude"], report["longitude"]
    username = f"@{user['username']}" if user["username"] else "нет"

    await bot.send_media_group(admin_id, media=[
        InputMediaPhoto(media=report["before_photo"], caption=f"Отчёт №{report_id}: ДО"),
        InputMediaPhoto(media=report["after_photo"], caption=f"Отчёт №{report_id}: ПОСЛЕ"),
    ])
    await bot.send_location(admin_id, latitude=lat, longitude=lon)
    await bot.send_message(
        admin_id,
        f"🧾 <b>Отчёт №{report_id}</b>\n"
        f"ФИО: {escape(user['full_name'])}\n"
        f"Username: {escape(username)}\n"
        f"ID: <a href=\"tg://user?id={user['id']}\">{user['id']}</a>\n"
        f"Регион: {escape(user['region'])}\n"
        f"Координаты: <code>{lat:.6f}, {lon:.6f}</code>\n"
        f"<a href=\"https://www.google.com/maps?q={lat:.6f},{lon:.6f}\">Открыть в Google Maps</a>\n"
        f"Между фото: <b>{format_duration(report['started_at'], report['finished_at'])}</b>\n"
        f"Уже подтверждено уборок: {user['approved']}",
        reply_markup=review_keyboard(report_id),
    )


@router.callback_query(F.data.startswith("review:"))
async def review(callback: CallbackQuery, db: Database, admins: Admins):
    if not admins.is_admin(callback.from_user):
        await callback.answer("Только для модератора.", show_alert=True)
        return

    _, report_id, verdict = callback.data.split(":")
    approve = verdict == "ok"
    result = db.review(int(report_id), approve)
    if result is None:
        await callback.answer("Этот отчёт уже проверен.", show_alert=True)
        return

    user, certificate = result
    decision = "✅ Принят" if approve else "❌ Отклонён"
    await callback.answer(decision)
    await callback.message.edit_text(f"{callback.message.html_text}\n\n<b>{decision}</b>")

    if approve:
        done = user["approved"]
        text = f"✅ Ваша уборка подтверждена! Прогресс: <b>{min(done, GOAL)}/{GOAL}</b>"
        if done > GOAL:
            text = f"✅ Ваша уборка подтверждена! Всего уборок: <b>{done}</b>"
        elif done < GOAL:
            text += f"\nДо сертификата осталось: {GOAL - done}."
    else:
        text = ("❌ Ваш отчёт не прошёл проверку.\n"
                "Убедитесь, что фото «ДО» и «ПОСЛЕ» сделаны с одного ракурса, и попробуйте снова.")

    try:
        await callback.bot.send_message(user["id"], text)
        if certificate:
            await callback.bot.send_message(
                user["id"],
                f"🏆 <b>Поздравляем, {escape(user['full_name'])}!</b>\n"
                f"Вы сделали {GOAL} уборки — ваш сертификат готов.\n"
                f"Уникальный ID: <code>{certificate}</code>",
            )
    except TelegramAPIError:
        log.warning("Не удалось уведомить пользователя %s (заблокировал бота?)", user["id"])


# ────────────────────────────── Всё остальное ──────────────────────────────

@router.message(StateFilter(None))
async def fallback(message: Message, db: Database):
    if db.user(message.from_user.id):
        await message.answer("Выберите действие в меню 👇", reply_markup=MAIN_MENU)
    else:
        await message.answer("Нажмите /start, чтобы зарегистрироваться.")


# ────────────────────────────── Запуск ──────────────────────────────

def load_env():
    try:
        from dotenv import load_dotenv
    except ImportError:
        return
    load_dotenv(BASE_DIR / ".env")


async def main():
    load_env()
    token = os.getenv("BOT_TOKEN", "").strip()
    ids = {int(x) for x in os.getenv("ADMIN_ID", "").replace(" ", "").split(",") if x.isdigit()}
    usernames = {
        x.lstrip("@").lower()
        for x in os.getenv("ADMIN_USERNAMES", DEFAULT_ADMIN_USERNAMES).replace(" ", "").split(",")
        if x.strip("@")
    }
    if not token:
        raise SystemExit("Не задан BOT_TOKEN (см. bot/.env.example)")

    db = Database(BASE_DIR / "ecoteam.db")
    bot = Bot(token, default=DefaultBotProperties(parse_mode=ParseMode.HTML))
    dp = Dispatcher(storage=SQLiteStorage(db), db=db, admins=Admins(db, ids, usernames))
    dp.include_router(router)

    await dp.start_polling(bot)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    asyncio.run(main())
