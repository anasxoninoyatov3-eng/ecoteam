// Сертификат рисуется на canvas (так кириллица и узбекская латиница выглядят как на сайте),
// затем вставляется в PDF формата A4 (альбомная ориентация).

const W = 1754;
const H = 1240;

function wrap(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  words.forEach((w) => {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function drawLeaf(ctx, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(new Path2D('M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z'));
  ctx.stroke(new Path2D('M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12'));
  ctx.restore();
}

export async function renderCertificate({ name, challenge, points, date, id, t }) {
  try {
    await Promise.all([
      document.fonts.load('600 80px "Unbounded"'),
      document.fonts.load('700 40px "Unbounded"'),
      document.fonts.load('500 28px "Onest"'),
    ]);
  } catch {
    /* шрифты не загрузились — будет системный */
  }

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Фон
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#fbf8f1');
  bg.addColorStop(1, '#f1e9d8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Рамки
  ctx.strokeStyle = '#1f6f43';
  ctx.lineWidth = 10;
  ctx.strokeRect(50, 50, W - 100, H - 100);
  ctx.strokeStyle = '#e3a83b';
  ctx.lineWidth = 3;
  ctx.strokeRect(78, 78, W - 156, H - 156);

  // Декоративные листья в углах
  drawLeaf(ctx, 110, 110, 90, '#1f6f43');
  drawLeaf(ctx, W - 200, 110, 90, '#1f6f43');

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const cx = W / 2;

  // Логотип
  ctx.fillStyle = '#1d2a22';
  ctx.font = '600 44px "Unbounded", sans-serif';
  ctx.fillText('EcoTeam', cx, 170);
  ctx.fillStyle = '#c4553b';
  ctx.font = '700 22px "Unbounded", sans-serif';
  ctx.fillText('U Z B E K I S T A N', cx, 205);

  // Заголовок
  ctx.fillStyle = '#1d2a22';
  ctx.font = '600 96px "Unbounded", sans-serif';
  ctx.fillText(t('cert_title'), cx, 340);
  ctx.fillStyle = '#1f6f43';
  ctx.font = '600 38px "Unbounded", sans-serif';
  ctx.fillText(t('cert_sub'), cx, 400);

  // Кому
  ctx.fillStyle = '#4a554e';
  ctx.font = '500 32px "Onest", sans-serif';
  ctx.fillText(t('cert_given'), cx, 500);

  ctx.fillStyle = '#1d2a22';
  let nameSize = 70;
  ctx.font = `600 ${nameSize}px "Unbounded", sans-serif`;
  while (ctx.measureText(name).width > W - 400 && nameSize > 40) {
    nameSize -= 4;
    ctx.font = `600 ${nameSize}px "Unbounded", sans-serif`;
  }
  ctx.fillText(name, cx, 610);
  ctx.strokeStyle = '#e3a83b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 420, 640);
  ctx.lineTo(cx + 420, 640);
  ctx.stroke();

  // Что сделано
  ctx.fillStyle = '#4a554e';
  ctx.font = '500 32px "Onest", sans-serif';
  ctx.fillText(t('cert_done'), cx, 710);

  ctx.fillStyle = '#1f6f43';
  ctx.font = '600 42px "Unbounded", sans-serif';
  const lines = wrap(ctx, `«${challenge}»`, W - 400).slice(0, 2);
  lines.forEach((l, i) => ctx.fillText(l, cx, 790 + i * 64));

  ctx.fillStyle = '#4a554e';
  ctx.font = '600 30px "Onest", sans-serif';
  ctx.fillText(t('cert_points', { points }), cx, 790 + lines.length * 64 + 30);

  // Низ: дата, номер, сайт
  ctx.font = '500 26px "Onest", sans-serif';
  ctx.fillStyle = '#4a554e';
  ctx.textAlign = 'left';
  ctx.fillText(`${t('cert_date')}: ${date}`, 170, H - 150);
  ctx.textAlign = 'right';
  ctx.fillText(`${t('cert_id')}: ${String(id).slice(0, 8).toUpperCase()}`, W - 170, H - 150);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1f6f43';
  ctx.font = '700 30px "Unbounded", sans-serif';
  ctx.fillText('ecoteam.uz', cx, H - 150);

  return canvas;
}

export async function downloadCertificate(opts) {
  const canvas = await renderCertificate(opts);
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 297, 210);
  const safeName = opts.name.replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 40);
  pdf.save(`EcoTeam_${safeName}_${String(opts.id).slice(0, 8)}.pdf`);
}
