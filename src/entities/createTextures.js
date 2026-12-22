function canvasTexture(scene, key, width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'));
  scene.textures.addCanvas(key, canvas);
}

function drawBird(ctx, wingLift) {
  ctx.save();
  ctx.translate(64, 48);
  ctx.shadowColor = 'rgba(32, 74, 98, .22)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 4;

  ctx.fillStyle = '#db754c';
  ctx.beginPath();
  ctx.moveTo(-26, 7);
  ctx.lineTo(-45, -2);
  ctx.lineTo(-34, 18);
  ctx.lineTo(-14, 14);
  ctx.fill();

  ctx.fillStyle = '#f4a35f';
  ctx.beginPath();
  ctx.ellipse(-4, 1, 33, 25, -0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  const bodyShade = ctx.createLinearGradient(-18, -18, 19, 20);
  bodyShade.addColorStop(0, '#ffd895');
  bodyShade.addColorStop(1, '#e78a52');
  ctx.fillStyle = bodyShade;
  ctx.beginPath();
  ctx.ellipse(0, 2, 27, 19, 0.04, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff0d4';
  ctx.beginPath();
  ctx.ellipse(5, 10, 16, 11, 0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(-7, 0);
  ctx.rotate(wingLift);
  ctx.fillStyle = '#d97b4c';
  ctx.beginPath();
  ctx.ellipse(-1, 0, 18, 10, -0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 219, 164, .72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.quadraticCurveTo(-3, -3, 5, -5);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#fffdf5';
  ctx.beginPath();
  ctx.ellipse(16, -9, 8, 10, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#263d4c';
  ctx.beginPath();
  ctx.ellipse(19, -8, 3.1, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(20, -10, 1.4, 0, Math.PI * 2);
  ctx.fill();

  const beak = ctx.createLinearGradient(24, -2, 43, 4);
  beak.addColorStop(0, '#ffcb62');
  beak.addColorStop(1, '#ed8a38');
  ctx.fillStyle = beak;
  ctx.beginPath();
  ctx.moveTo(23, -2);
  ctx.quadraticCurveTo(36, -4, 44, 1);
  ctx.quadraticCurveTo(36, 8, 23, 5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(132, 75, 43, .2)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = 'rgba(211, 98, 79, .55)';
  ctx.beginPath();
  ctx.ellipse(11, 5, 3.5, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function createTextures(scene) {
  const birdCanvas = document.createElement('canvas');
  birdCanvas.width = 384;
  birdCanvas.height = 96;
  const birdContext = birdCanvas.getContext('2d');
  [-0.62, 0, 0.62].forEach((lift, index) => {
    birdContext.save();
    birdContext.translate(index * 128, 0);
    drawBird(birdContext, lift);
    birdContext.restore();
  });
  scene.textures.addSpriteSheet('bird', birdCanvas, { frameWidth: 128, frameHeight: 96 });

  canvasTexture(scene, 'pipe-body', 88, 32, ctx => {
    const gradient = ctx.createLinearGradient(0, 0, 88, 0);
    gradient.addColorStop(0, '#24764e');
    gradient.addColorStop(0.17, '#55b77a');
    gradient.addColorStop(0.39, '#8bd28c');
    gradient.addColorStop(0.57, '#54b476');
    gradient.addColorStop(1, '#25704c');
    ctx.fillStyle = gradient;
    ctx.fillRect(2, 0, 84, 32);
    ctx.fillStyle = 'rgba(225, 255, 193, .38)';
    ctx.fillRect(13, 0, 4, 32);
    ctx.fillStyle = 'rgba(11, 63, 48, .3)';
    ctx.fillRect(75, 0, 5, 32);
    ctx.strokeStyle = '#236846';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 0, 84, 32);
    ctx.fillStyle = 'rgba(255,255,255,.1)';
    for (let y = 5; y < 32; y += 11) ctx.fillRect(27, y, 35, 2);
  });

  canvasTexture(scene, 'pipe-cap', 104, 34, ctx => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 34);
    gradient.addColorStop(0, '#8bdb91');
    gradient.addColorStop(0.22, '#54b978');
    gradient.addColorStop(1, '#2b8055');
    ctx.fillStyle = gradient;
    ctx.fillRect(2, 2, 100, 30);
    ctx.fillStyle = 'rgba(230,255,195,.48)';
    ctx.fillRect(9, 5, 5, 23);
    ctx.fillStyle = 'rgba(11,63,48,.22)';
    ctx.fillRect(94, 5, 4, 23);
    ctx.strokeStyle = '#246d4b';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, 100, 30);
    ctx.fillStyle = 'rgba(236,255,198,.45)';
    ctx.fillRect(4, 2, 96, 3);
  });

  canvasTexture(scene, 'cloud', 220, 100, ctx => {
    ctx.shadowColor = 'rgba(75, 140, 171, .18)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    const gradient = ctx.createLinearGradient(0, 20, 0, 84);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(1, '#eaf8ff');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(88, 62, 65, 27, 0, 0, Math.PI * 2);
    ctx.ellipse(63, 51, 34, 27, 0, 0, Math.PI * 2);
    ctx.ellipse(104, 40, 42, 37, 0, 0, Math.PI * 2);
    ctx.ellipse(145, 54, 35, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  canvasTexture(scene, 'ground', 256, 104, ctx => {
    const earth = ctx.createLinearGradient(0, 0, 0, 104);
    earth.addColorStop(0, '#c58a56');
    earth.addColorStop(0.25, '#a76b43');
    earth.addColorStop(1, '#774d3f');
    ctx.fillStyle = earth;
    ctx.fillRect(0, 0, 256, 104);
    ctx.fillStyle = '#75bb67';
    ctx.fillRect(0, 0, 256, 11);
    ctx.fillStyle = '#a4d878';
    ctx.fillRect(0, 0, 256, 3);
    for (let x = 4; x < 256; x += 17) {
      ctx.fillStyle = x % 2 ? '#f0d093' : '#855540';
      ctx.globalAlpha = 0.45;
      ctx.fillRect(x, 28 + (x * 7 % 57), 3 + x % 4, 2);
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = 'rgba(51, 128, 68, .75)';
    ctx.lineWidth = 2;
    for (let x = 5; x < 256; x += 21) {
      ctx.beginPath();
      ctx.moveTo(x, 9);
      ctx.quadraticCurveTo(x + 5, -1 - x % 7, x + 7, 3);
      ctx.stroke();
    }
  });

  canvasTexture(scene, 'spark', 12, 12, ctx => {
    const glow = ctx.createRadialGradient(6, 6, 0, 6, 6, 6);
    glow.addColorStop(0, 'rgba(255,255,235,1)');
    glow.addColorStop(0.4, 'rgba(255,245,194,.75)');
    glow.addColorStop(1, 'rgba(255,245,194,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 12, 12);
  });
}
