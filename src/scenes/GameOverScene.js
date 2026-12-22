import { WorldScene } from './WorldScene.js';
import { addButton, addText } from '../ui.js';

export class GameOverScene extends WorldScene {
  constructor() {
    super('GameOver');
  }

  init(data) {
    this.score = data.score || 0;
    this.best = data.best || 0;
  }

  create() {
    super.create();
    this.audio = this.game.audioManager;
    this.audio.play('gameover');
    this.ui = this.add.container(0, 0).setDepth(40);
    this.layout();
    this.scale.on('resize', this.layout, this);
  }

  layout() {
    const w = this.scale.width;
    const h = this.scale.height;
    this.ui.removeAll(true);
    const shade = this.add.rectangle(w / 2, h / 2, w, h, 0x20384b, 0.48);
    const panel = this.add.graphics();
    panel.fillStyle(0xfaf5e6, 0.98);
    panel.fillRoundedRect(w * 0.105, h * 0.245, w * 0.79, h * 0.53, 26);
    panel.lineStyle(2, 0xffffff, 0.8);
    panel.strokeRoundedRect(w * 0.105, h * 0.245, w * 0.79, h * 0.53, 26);
    const title = addText(this, w / 2, h * 0.315, 'FLIGHT\'S OVER', 26, '#456e6b', { stroke: '#faf5e6', strokeThickness: 2 });

    const medal = this.score >= 20 ? '✦' : this.score >= 8 ? '✧' : this.score >= 3 ? '◇' : '·';
    const medalColor = this.score >= 20 ? '#e5a944' : this.score >= 8 ? '#879fa9' : '#ad855a';
    const medalText = addText(this, w / 2, h * 0.405, medal, 46, medalColor, { stroke: '#faf5e6', strokeThickness: 1, shadow: false });
    const medalName = this.score >= 20 ? 'GOLDEN WINGS' : this.score >= 8 ? 'SILVER LINING' : this.score >= 3 ? 'BRONZE BREEZE' : 'FIRST FLIGHT';
    const medalLabel = addText(this, w / 2, h * 0.457, medalName, 11, '#7a8575', { stroke: '#faf5e6', strokeThickness: 0 });

    const scoreTitle = addText(this, w * 0.35, h * 0.53, 'FLIGHT', 11, '#879087', { stroke: '#faf5e6', strokeThickness: 0 });
    const bestTitle = addText(this, w * 0.65, h * 0.53, 'PERSONAL BEST', 11, '#879087', { stroke: '#faf5e6', strokeThickness: 0 });
    const scoreValue = addText(this, w * 0.35, h * 0.58, String(this.score), 30, '#456e6b', { stroke: '#faf5e6', strokeThickness: 1, shadow: false });
    const bestValue = addText(this, w * 0.65, h * 0.58, String(this.best), 30, '#456e6b', { stroke: '#faf5e6', strokeThickness: 1, shadow: false });

    const replay = addButton(this, w / 2, h * 0.67, w * 0.58, 49, 'ONE MORE FLIGHT', () => {
      this.audio.play('button');
      this.scene.stop('Game');
      this.scene.start('Game');
    }, { fontSize: 16 });
    const menu = addButton(this, w * 0.36, h * 0.755, w * 0.36, 39, 'HOME', () => {
      this.audio.play('button');
      this.scene.stop('Game');
      this.scene.start('Menu');
    }, { fontSize: 13, topColor: 0xf5f2dc, bottomColor: 0xdde8cc, textColor: '#456b64', textStroke: '#f5f2dc', strokeColor: 0xffffff });
    const share = addButton(this, w * 0.65, h * 0.755, w * 0.36, 39, 'SHARE', () => this.shareScore(), {
      fontSize: 13, topColor: 0xf5f2dc, bottomColor: 0xdde8cc, textColor: '#456b64', textStroke: '#f5f2dc', strokeColor: 0xffffff
    });
    this.ui.add([shade, panel, title, medalText, medalLabel, scoreTitle, bestTitle, scoreValue, bestValue, replay, menu, share]);
    this.tweens.from(this.ui, { alpha: 0, scale: 0.94, duration: 300, ease: 'Back.Out' });
  }

  async shareScore() {
    const shareData = { title: 'Skybound Flutter', text: `I flew through ${this.score} pipe${this.score === 1 ? '' : 's'} in Skybound Flutter! Can you beat me?` };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) await navigator.clipboard.writeText(`${shareData.text} ${location.href}`);
      this.audio.play('button');
    } catch (error) {
      if (error.name !== 'AbortError') console.warn('Sharing this flight was not available.', error);
    }
  }

  update(time, delta) {
    this.updateClouds(delta, 4);
  }

  shutdown() {
    super.shutdown();
    this.scale.off('resize', this.layout, this);
  }
}
