import { WorldScene } from './WorldScene.js';
import { Bird } from '../entities/Bird.js';
import { PipePair } from '../entities/PipePair.js';
import { addPill, addText } from '../ui.js';
import { getSettings, saveBestScore } from '../settings.js';

export class GameScene extends WorldScene {
  constructor() {
    super('Game');
    this.pipes = [];
    this.particles = null;
    this.score = 0;
    this.started = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.elapsed = 0;
    this.lastPipeCenter = null;
  }

  create() {
    super.create();
    this.audio = this.game.audioManager;
    if (this.audio && getSettings().music) this.audio.startMusic();
    this.settings = this.registry.get('theme');
    this.score = 0;
    this.elapsed = 0;
    this.isPaused = false;
    this.isGameOver = false;
    this.started = false;
    this.pipes = [];
    this.lastPipeCenter = null;
    this.scorePopups = [];
    this.groundY = this.scale.height - 52;
    this.ground = this.add.tileSprite(0, this.scale.height - 52, this.scale.width + 2, 104, 'ground').setOrigin(0).setDepth(12);
    this.bird = new Bird(this, this.scale.width * 0.31, this.scale.height * 0.43);
    this.hudPlate = addPill(this, this.scale.width / 2, 58, 114, 55, 0x22505d, 0.24).setDepth(25);
    this.scoreText = addText(this, this.scale.width / 2, 52, '0', 37, '#fffaf0', { stroke: '#48767c', strokeThickness: 5 }).setDepth(26);
    this.pauseButton = addText(this, this.scale.width - 35, 36, 'Ⅱ', 23, '#fffaf0', { stroke: '#47757a', strokeThickness: 3 }).setDepth(27);
    this.pauseButton.setInteractive({ useHandCursor: true }).on('pointerdown', () => this.togglePause());
    this.startHint = addText(this, this.scale.width / 2, this.scale.height * 0.69, 'TAP TO FLAP', 17, '#fffaf0', { stroke: '#4d7b78', strokeThickness: 3 }).setDepth(26);
    this.tweens.add({ targets: this.startHint, alpha: 0.35, duration: 720, yoyo: true, repeat: -1 });
    this.particles = this.add.particles(0, 0, 'spark', {
      speed: { min: 45, max: 115 },
      angle: { min: 155, max: 225 },
      lifespan: 360,
      scale: { start: 0.75, end: 0 },
      alpha: { start: 0.72, end: 0 },
      quantity: 3,
      emitting: false,
      blendMode: 'ADD'
    }).setDepth(9);

    this.input.on('pointerdown', this.handleTap, this);
    this.input.keyboard.on('keydown-SPACE', this.handleTap, this);
    this.input.keyboard.on('keydown-UP', this.handleTap, this);
    this.input.keyboard.on('keydown-ESC', this.togglePause, this);
    this.input.keyboard.on('keydown-P', this.togglePause, this);
    this.scale.on('resize', this.handleResize, this);
  }

  handleTap() {
    if (this.isPaused || this.isGameOver) return;
    if (!this.started) {
      this.started = true;
      this.startHint.setVisible(false);
      this.spawnPipe(this.scale.width + 150);
    }
    this.bird.flap();
  }

  handleResize(gameSize) {
    const width = gameSize.width;
    const height = gameSize.height;
    this.groundY = height - 52;
    this.ground.setPosition(0, height - 52).setSize(width + 2, 104);
    this.hudPlate.setPosition(width / 2, 58);
    this.scoreText.setPosition(width / 2, 52);
    this.pauseButton.setPosition(width - 35, 36);
    if (!this.started) {
      this.bird.sprite.setPosition(width * 0.31, height * 0.43);
      this.startHint.setPosition(width / 2, height * 0.69);
    }
  }

  spawnPipe(x) {
    const gap = Math.max(148, 190 - Math.min(this.score, 18) * 2.15);
    const low = 130 + gap / 2;
    const high = this.groundY - 112 - gap / 2;
    let center = Phaser.Math.Between(low, Math.max(low, high));
    if (this.lastPipeCenter !== null) {
      center = Phaser.Math.Clamp(center, this.lastPipeCenter - 112, this.lastPipeCenter + 112);
      center = Phaser.Math.Clamp(center, low, high);
    }
    this.lastPipeCenter = center;
    this.pipes.push(new PipePair(this, x, center, gap));
  }

  emitFlapParticles(x, y) {
    this.particles.emitParticleAt(x - 13, y + 7, 3);
  }

  togglePause() {
    if (!this.started || this.isGameOver) return;
    this.isPaused = !this.isPaused;
    this.pauseButton.setText(this.isPaused ? '▶' : 'Ⅱ');
    if (this.isPaused) this.showPausePanel();
    else if (this.pausePanel) {
      this.pausePanel.destroy();
      this.pausePanel = null;
    }
  }

  showPausePanel() {
    this.pausePanel = this.add.container(0, 0).setDepth(50);
    const w = this.scale.width;
    const h = this.scale.height;
    const shade = this.add.rectangle(w / 2, h / 2, w, h, 0x173b4b, 0.46).setInteractive();
    const panel = this.add.graphics();
    panel.fillStyle(0xfaf5e6, 0.96);
    panel.fillRoundedRect(w * 0.14, h * 0.36, w * 0.72, h * 0.25, 22);
    const title = addText(this, w / 2, h * 0.42, 'TAKE A BREATHER', 23, '#436b69', { stroke: '#faf5e6', strokeThickness: 2 });
    const resume = this.createPanelButton(w / 2, h * 0.51, 'KEEP FLYING', () => this.togglePause());
    const menu = this.createPanelButton(w / 2, h * 0.57, 'BACK TO NEST', () => this.scene.start('Menu'), true);
    this.pausePanel.add([shade, panel, title, resume, menu]);
  }

  createPanelButton(x, y, label, callback, smaller = false) {
    const text = addText(this, x, y, label, smaller ? 12 : 14, '#fffaf0', { stroke: '#47776b', strokeThickness: 2 });
    const plate = this.add.graphics();
    plate.fillStyle(smaller ? 0x76ab91 : 0x529c82, 1);
    plate.fillRoundedRect(x - 82, y - 16, 164, 32, 16);
    const zone = this.add.zone(x, y, 164, 34).setInteractive({ useHandCursor: true });
    zone.on('pointerdown', callback);
    const container = this.add.container(0, 0, [plate, text, zone]);
    return container;
  }

  update(time, delta) {
    this.updateClouds(delta, 12);
    if (this.isPaused || this.isGameOver) return;
    const dt = Math.min(delta / 1000, 0.04);
    this.ground.tilePositionX += this.started ? 190 * dt : 11 * dt;
    if (!this.started) {
      this.bird.sprite.y += Math.sin(time / 270) * 0.16;
      return;
    }
    this.elapsed += dt;
    this.bird.update(dt);
    this.particles.setPosition(this.bird.sprite.x - 12, this.bird.sprite.y + 7);
    const speed = Math.min(310, 202 + Math.floor(this.score / 4) * 12);
    let rightmost = -Infinity;
    for (let i = this.pipes.length - 1; i >= 0; i--) {
      const pipe = this.pipes[i];
      pipe.update(dt, speed);
      rightmost = Math.max(rightmost, pipe.x);
      if (!pipe.scored && pipe.x + pipe.width / 2 < this.bird.sprite.x) {
        pipe.scored = true;
        this.score += 1;
        this.scoreText.setText(String(this.score));
        this.audio.play('score');
        this.showScorePopup(pipe.x);
      }
      if (pipe.containsPoint(this.bird.sprite.x, this.bird.sprite.y)) {
        this.endGame(false);
        return;
      }
      if (pipe.x < -100) {
        pipe.destroy();
        this.pipes.splice(i, 1);
      }
    }
    if (this.pipes.length === 0 || rightmost < this.scale.width - 262) {
      this.spawnPipe(this.scale.width + 95);
    }
    const birdBounds = this.bird.sprite.getBounds();
    if (birdBounds.bottom >= this.groundY || birdBounds.top <= 0) {
      this.endGame(birdBounds.bottom >= this.groundY);
    }
  }

  showScorePopup(x) {
    const popup = addText(this, x, this.bird.sprite.y - 27, '+1', 18, '#fff2ac', { stroke: '#4c7775', strokeThickness: 3 });
    popup.setDepth(35);
    this.tweens.add({ targets: popup, y: popup.y - 40, alpha: 0, duration: 550, onComplete: () => popup.destroy() });
  }

  endGame(hitGround) {
    if (this.isGameOver) return;
    this.isGameOver = true;
    this.bird.dead = true;
    this.particles.stop();
    this.audio.play(hitGround ? 'ground' : 'hit');
    if (!hitGround) this.cameras.main.shake(150, 0.008);
    const best = saveBestScore(this.score);
    if (this.score >= 3) this.audio.play('medal');
    this.time.delayedCall(480, () => {
      this.scene.launch('GameOver', { score: this.score, best });
      this.scene.pause();
    });
  }

  shutdown() {
    super.shutdown();
    this.input.off('pointerdown', this.handleTap, this);
    this.input.keyboard.off('keydown-SPACE', this.handleTap, this);
    this.input.keyboard.off('keydown-UP', this.handleTap, this);
    this.input.keyboard.off('keydown-ESC', this.togglePause, this);
    this.input.keyboard.off('keydown-P', this.togglePause, this);
    this.scale.off('resize', this.handleResize, this);
    this.pipes.forEach(pipe => pipe.destroy());
    this.pipes = [];
  }
}
