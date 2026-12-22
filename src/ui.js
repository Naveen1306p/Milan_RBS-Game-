export function addText(scene, x, y, text, size, color = '#fffaf0', options = {}) {
  return scene.add.text(x, y, text, {
    fontFamily: options.fontFamily || 'Nunito, sans-serif',
    fontSize: `${size}px`,
    fontStyle: options.bold === false ? 'normal' : '900',
    color,
    align: options.align || 'center',
    lineSpacing: options.lineSpacing || 3,
    stroke: options.stroke || '#31556a',
    strokeThickness: options.strokeThickness === undefined ? 4 : options.strokeThickness,
    shadow: options.shadow === false ? undefined : {
      offsetX: 0,
      offsetY: 3,
      color: 'rgba(30, 65, 78, .28)',
      blur: 5,
      fill: true
    }
  }).setOrigin(0.5);
}

export function addButton(scene, x, y, width, height, label, onClick, options = {}) {
  const root = scene.add.container(x, y).setDepth(options.depth || 30);
  const shadow = scene.add.graphics();
  shadow.fillStyle(options.shadowColor || 0x39734f, 0.32);
  shadow.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, height / 2);
  const plate = scene.add.graphics();
  plate.fillGradientStyle(
    options.topColor || 0xffca71,
    options.topColor || 0xffca71,
    options.bottomColor || 0xf19a51,
    options.bottomColor || 0xf19a51,
    1
  );
  plate.fillRoundedRect(-width / 2, -height / 2, width, height, height / 2);
  plate.lineStyle(2, options.strokeColor || 0xffe6a8, 0.88);
  plate.strokeRoundedRect(-width / 2, -height / 2, width, height, height / 2);
  const text = addText(scene, 0, -1, label, options.fontSize || 22, options.textColor || '#fffaf0', {
    stroke: options.textStroke || '#9e5d38',
    strokeThickness: 3
  });
  root.add([shadow, plate, text]);
  const zone = scene.add.zone(0, 0, width, height).setOrigin(0.5).setInteractive({ useHandCursor: true });
  root.add(zone);
  zone.on('pointerover', () => scene.tweens.add({ targets: root, scale: 1.045, duration: 110, ease: 'Sine.Out' }));
  zone.on('pointerout', () => scene.tweens.add({ targets: root, scale: 1, duration: 120, ease: 'Sine.Out' }));
  zone.on('pointerdown', () => scene.tweens.add({
    targets: root,
    scale: 0.96,
    duration: 65,
    yoyo: true,
    onComplete: () => onClick()
  }));
  return root;
}

export function addPill(scene, x, y, width, height, fill = 0x133b4b, alpha = 0.28) {
  const graphics = scene.add.graphics();
  graphics.fillStyle(fill, alpha);
  graphics.fillRoundedRect(x - width / 2, y - height / 2, width, height, height / 2);
  graphics.lineStyle(1, 0xffffff, 0.2);
  graphics.strokeRoundedRect(x - width / 2, y - height / 2, width, height, height / 2);
  return graphics;
}
