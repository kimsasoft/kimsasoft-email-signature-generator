const canvas = document.querySelector('#signature');
const ctx = canvas.getContext('2d');
const form = document.querySelector('#signature-form');
const logo = new Image();
const mark = new Image();
logo.src = signatureImages.logo;
mark.src = signatureImages.isotipo;

function fitText(text, maxWidth, size, weight = '400', style = '') {
  let fontSize = size;
  do {
    ctx.font = `${style} ${weight} ${fontSize}px Arial`.trim();
    if (ctx.measureText(text).width <= maxWidth) break;
    fontSize--;
  } while (fontSize > 15);
}

function drawIcon(type, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#006da5';
  ctx.fillStyle = '#006da5';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (type === 'phone') {
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'white'; ctx.beginPath(); ctx.moveTo(-6, -8); ctx.bezierCurveTo(-8, -3, 2, 8, 7, 7); ctx.lineTo(9, 4); ctx.moveTo(-6, -8); ctx.lineTo(-3, -5); ctx.stroke();
  } else if (type === 'email') {
    ctx.fillRect(-16, -11, 32, 22); ctx.strokeStyle = 'white'; ctx.beginPath(); ctx.moveTo(-14, -9); ctx.lineTo(0, 2); ctx.lineTo(14, -9); ctx.stroke();
  } else if (type === 'address') {
    ctx.beginPath(); ctx.arc(0, -4, 11, Math.PI, 0); ctx.bezierCurveTo(11, 4, 0, 13, 0, 13); ctx.bezierCurveTo(0, 13, -11, 4, -11, -4); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -4, 3, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-13, 14); ctx.lineTo(13, 14); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 6, 15, 0, 0, Math.PI * 2); ctx.moveTo(-14, -5); ctx.lineTo(14, -5); ctx.moveTo(-14, 5); ctx.lineTo(14, 5); ctx.stroke();
  }
  ctx.restore();
}

function draw() {
  const values = Object.fromEntries(new FormData(form));
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1200, 600);
  if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, 45, 235, 380, 144);
  ctx.fillStyle = '#009fce'; ctx.fillRect(466, 90, 3, 420);
  if (mark.complete && mark.naturalWidth) {
    ctx.globalAlpha = .4; ctx.drawImage(mark, 625, 95, 405, 405); ctx.globalAlpha = 1;
  }
  ctx.fillStyle = '#006ba5';
  fitText(values.name, 625, 45, '700'); ctx.fillText(values.name, 525, 190);
  ctx.fillStyle = '#0099c7';
  fitText(values.role, 625, 27, '400', 'italic'); ctx.fillText(values.role, 525, 235);
  const rows = [['phone', values.phone], ['email', values.email], ['address', values.address], ['website', values.website]];
  rows.forEach(([type, text], index) => {
    if (!text) return;
    const y = 300 + index * 52;
    drawIcon(type, 542, y - 8);
    ctx.fillStyle = '#007aaf'; fitText(text, 570, 27); ctx.fillText(text, 580, y);
  });
}

logo.addEventListener('load', draw);
mark.addEventListener('load', draw);
form.addEventListener('input', draw);
document.querySelector('#download').addEventListener('click', () => {
  draw();
  const link = document.createElement('a');
  link.download = 'kimsasoft-email-signature.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
});
draw();
