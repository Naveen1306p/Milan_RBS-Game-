import { createTextures } from '../entities/createTextures.js';

export class WorldScene extends Phaser.Scene {
  constructor(key) {
    super(key);
    this.clouds = [];
    this.backgroundWidth = 0;
    this.backgroundHeight = 0;
  }

  create() {
    if (!this.textures.exists('bird')) {
      createTextures(this);
      this.anims.create({
        key: 'bird-flap',
        frames: this.anims.generateFrameNumbers('bird', { start: 0, end: 2 }),
        frameRate: 13,
        repeat: -1
      });
    }
    this.backgroundGraphics = this.add.graphics().setDepth(-20);
    this.mountainGraphics = this.add.graphics().setDepth(-15);
    this.clouds = [];
    for (let i = 0; i < 8; i++) {
      const cloud = this.add.image(0, 0, 'cloud')
        .setDepth(-10 + (i % 3))
        .setAlpha(0.32 + (i % 3) * 0.12)
        .setScale(0.38 + (i % 4) * 0.15);
      this.clouds.push(cloud);
    }
    this.drawSky();
    this.scale.on('resize', this.handleResize, this);
  }

  getTheme() {
    return this.registry.get('theme') || 'day';
  }

  palette() {
    const theme = this.getTheme();
    if (theme === 'sunset') return {
      top: 0x627bb3, bottom: 0xf7a06f, far: 0x847bb2, near: 0x526d7d,
      hillFar: 0x718264, hillNear: 0x567b62, light: 0xffd5a1
    };
    if (theme === 'night') return {
      top: 0x172b58, bottom: 0x526e9e, far: 0x394b72, near: 0x263e58,
      hillFar: 0x385b5c, hillNear: 0x294e4b, light: 0xc3e6ee
    };
    return {
      top: 0x76c9ee, bottom: 0xd7f4e7, far: 0x9bc7c4, near: 0x64a989,
      hillFar: 0x81b887, hillNear: 0x5da36d, light: 0xfff0c4
    };
  }

  drawSky() {
    const width = Math.max(this.scale.width, 320);
    const height = Math.max(this.scale.height, 480);
    this.backgroundWidth = width;
    this.backgroundHeight = height;
    const palette = this.palette();
    const sky = this.backgroundGraphics;
    sky.clear();
    sky.fillGradientStyle(palette.top, palette.top, palette.bottom, palette.bottom, 1);
    sky.fillRect(0, 0, width, height);

    if (this.getTheme() === 'night') {
      let seed = 41;
      for (let i = 0; i < 52; i++) {
        seed = (seed * 16807) % 2147483647;
        const x = (seed % 10000) / 10000 * width;
        seed = (seed * 16807) % 2147483647;
        const y = (seed % 10000) / 10000 * height * 0.6;
        sky.fillStyle(0xfff2cb, 0.35 + (i % 4) * 0.12);
        sky.fillCircle(x, y, i % 9 === 0 ? 1.8 : 1);
      }
    }

    this.mountainGraphics.clear();
    this.mountainGraphics.fillStyle(palette.far, 0.54);
    this.mountainGraphics.beginPath();
    this.mountainGraphics.moveTo(0, height * 0.57);
    for (let i = 0; i <= 8; i++) {
      const x = width * i / 8;
      const peak = height * (0.38 + ((i * 13) % 4) * 0.035);
      this.mountainGraphics.lineTo(x, peak);
      this.mountainGraphics.lineTo(x + width / 16, height * 0.57);
    }
    this.mountainGraphics.lineTo(width, height * 0.67);
    this.mountainGraphics.lineTo(0, height * 0.67);
    this.mountainGraphics.closePath();
    this.mountainGraphics.fillPath();
    this.mountainGraphics.fillStyle(palette.near, 0.48);
    this.mountainGraphics.beginPath();
    this.mountainGraphics.moveTo(0, height * 0.66);
    this.mountainGraphics.lineTo(width * 0.15, height * 0.53);
    this.mountainGraphics.lineTo(width * 0.34, height * 0.67);
    this.mountainGraphics.lineTo(width * 0.54, height * 0.54);
    this.mountainGraphics.lineTo(width * 0.78, height * 0.69);
    this.mountainGraphics.lineTo(width, height * 0.55);
    this.mountainGraphics.lineTo(width, height * 0.82);
    this.mountainGraphics.lineTo(0, height * 0.82);
    this.mountainGraphics.closePath();
    this.mountainGraphics.fillPath();
    this.mountainGraphics.fillStyle(palette.hillFar, 0.56);
    this.mountainGraphics.fillEllipse(width * 0.24, height * 0.76, width * 0.84, height * 0.35);
    this.mountainGraphics.fillStyle(palette.hillNear, 0.68);
    this.mountainGraphics.fillEllipse(width * 0.87, height * 0.83, width * 1.1, height * 0.34);
    this.mountainGraphics.fillStyle(palette.light, this.getTheme() === 'night' ? 0.16 : 0.35);
    this.mountainGraphics.fillCircle(width * 0.78, height * 0.22, Math.min(width, height) * 0.085);

    this.clouds.forEach((cloud, index) => {
      cloud.setPosition((width * (index + 0.35) / this.clouds.length) % (width + 120), height * (0.12 + (index % 4) * 0.105));
    });
  }

  handleResize() {
    this.drawSky();
  }

  updateClouds(delta, speed = 10) {
    const width = this.scale.width;
    this.clouds.forEach((cloud, index) => {
      cloud.x -= (speed + index * 2) * delta / 1000;
      if (cloud.x < -140) cloud.x = width + 140;
    });
  }

  shutdown() {
    this.scale.off('resize', this.handleResize, this);
  }
}
