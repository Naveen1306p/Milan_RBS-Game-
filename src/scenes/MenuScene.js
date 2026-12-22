import { WorldScene } from './WorldScene.js';
import { AudioManager } from '../audio/AudioManager.js';
import { getSettings, getUnlockedThemeNames, updateSettings } from '../settings.js';
import { addButton, addPill, addText } from '../ui.js';

export class MenuScene extends WorldScene {
  constructor() {
    super('Menu');
  }

  create() {
    super.create();
    this.audio = this.game.audioManager || (this.game.audioManager = new AudioManager());
    this.settings = getSettings();
    if (this.settings.music) this.audio.startMusic();
    this.registry.set('theme', this.settings.theme);
    this.drawSky();
    this.ui = this.add.container(0, 0).setDepth(20);
    this.bird = this.add.sprite(0, 0, 'bird', 1).setScale(0.9).setDepth(5);
    this.bird.play('bird-flap');
    this.tweens.add({ targets: this.bird, y: '+=12', duration: 850, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
    this.tweens.add({ targets: this.bird, angle: { from: -4, to: 5 }, duration: 1100, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
    this.layoutMenu();
    this.scale.on('resize', this.layoutMenu, this);
  }

  layoutMenu() {
    const w = this.scale.width;
    const h = this.scale.height;
    const narrow = w < 390;
    this.ui.removeAll(true);
    this.bird.setPosition(w / 2, h * 0.37);
    const title = addText(this, w / 2, h * 0.145, 'SKYBOUND', narrow ? 39 : 46, '#fffaf0', { stroke: '#4a7b83', strokeThickness: 6 });
    const subtitle = addText(this, w / 2, h * 0.21, 'F L U T T E R', 14, '#fdf2d8', { stroke: '#557980', strokeThickness: 2 });
    this.ui.add([title, subtitle]);

    addPill(this, w / 2, h * 0.52, 200, 39, 0x326777, 0.26);
    const hint = addText(this, w / 2, h * 0.52, 'A LITTLE FLIGHT OF FANCY', 11, '#fffdf1', { stroke: '#527477', strokeThickness: 2 });
    this.ui.add(hint);

    const play = addButton(this, w / 2, h * 0.64, Math.min(232, w * 0.68), 60, 'LET’S FLY', () => {
      this.audio.unlock();
      this.audio.play('button');
      this.scene.start('Game');
    }, { fontSize: 24 });
    this.ui.add(play);

    const best = addText(this, w / 2, h * 0.735, `BEST FLIGHT   ${this.settings.best}`, 14, '#fff8df', { stroke: '#53767a', strokeThickness: 2 });
    this.ui.add(best);
    const settingButton = addButton(this, w / 2 - 62, h * 0.82, 124, 42, 'SETTINGS', () => {
      this.audio.play('button');
      this.openSettings();
    }, { fontSize: 14, topColor: 0xf5f2dc, bottomColor: 0xdde8cc, textColor: '#456b64', textStroke: '#f5f2dc', strokeColor: 0xffffff });
    this.ui.add(settingButton);
    const mute = addButton(this, w / 2 + 113, h * 0.82, 48, 42, this.settings.muted ? '♪̸' : '♪', () => {
      this.settings = updateSettings({ muted: !this.settings.muted });
      this.audio.setMuted(this.settings.muted);
      this.audio.play('button');
      this.layoutMenu();
    }, { fontSize: 20, topColor: 0xf5f2dc, bottomColor: 0xdde8cc, textColor: '#456b64', textStroke: '#f5f2dc', strokeColor: 0xffffff });
    this.ui.add(mute);
    const fullscreen = addText(this, w - 34, 28, '⛶', 24, '#ffffff', { stroke: '#527477', strokeThickness: 2 });
    fullscreen.setInteractive({ useHandCursor: true }).on('pointerdown', () => {
      if (this.scale.isFullscreen) this.scale.stopFullscreen();
      else this.scale.startFullscreen();
    });
    this.ui.add(fullscreen);
  }

  openSettings() {
    const w = this.scale.width;
    const h = this.scale.height;
    const overlay = this.add.container(0, 0).setDepth(60);
    const shade = this.add.rectangle(w / 2, h / 2, w, h, 0x163448, 0.48).setInteractive();
    const panel = this.add.graphics();
    panel.fillStyle(0xfaf5e6, 0.97);
    panel.fillRoundedRect(w * 0.1, h * 0.21, w * 0.8, h * 0.6, 24);
    panel.lineStyle(2, 0xffffff, 0.75);
    panel.strokeRoundedRect(w * 0.1, h * 0.21, w * 0.8, h * 0.6, 24);
    const heading = addText(this, w / 2, h * 0.29, 'YOUR LITTLE WORLD', 21, '#436b69', { stroke: '#faf5e6', strokeThickness: 2 });
    const unlocked = getUnlockedThemeNames(this.settings.best);
    const themeNames = { day: 'DAYLIGHT', sunset: 'SUNSET', night: 'MOONLIT' };
    const next = unlocked[(unlocked.indexOf(this.settings.theme) + 1) % unlocked.length];
    const themeLabel = addText(this, w / 2, h * 0.375, `SCENERY   ·   ${themeNames[this.settings.theme]}`, 15, '#4e716f', { stroke: '#faf5e6', strokeThickness: 1 });
    const themeButton = addButton(this, w / 2, h * 0.43, w * 0.58, 39, `CHANGE TO ${themeNames[next]}`, () => {
      this.settings = updateSettings({ theme: next });
      this.registry.set('theme', next);
      this.drawSky();
      overlay.destroy();
      this.openSettings();
    }, { fontSize: 13, topColor: 0xcfe8d2, bottomColor: 0xa9d2b2, textColor: '#3d695b', textStroke: '#eaf2dd', strokeColor: 0xffffff });
    const soundButton = addButton(this, w / 2, h * 0.49, w * 0.58, 39, `SOUND   ·   ${this.settings.muted ? 'OFF' : 'ON'}`, () => {
      this.settings = updateSettings({ muted: !this.settings.muted });
      this.audio.setMuted(this.settings.muted);
      overlay.destroy();
      this.openSettings();
    }, { fontSize: 13, topColor: 0xf3dcab, bottomColor: 0xe7bd7d, textColor: '#73583d', textStroke: '#fbefd0', strokeColor: 0xffffff });
    const musicButton = addButton(this, w / 2, h * 0.55, w * 0.58, 39, `MUSIC   ·   ${this.settings.music ? 'ON' : 'OFF'}`, () => {
      this.settings = updateSettings({ music: !this.settings.music });
      if (this.settings.music) this.audio.startMusic();
      else this.audio.stopMusic();
      overlay.destroy();
      this.openSettings();
    }, { fontSize: 13, topColor: 0xe1e7f2, bottomColor: 0xc3d2e6, textColor: '#53677a', textStroke: '#f5f5f4', strokeColor: 0xffffff });
    const volumeLabel = addText(this, w / 2, h * 0.615, `VOLUME   ·   ${Math.round(this.settings.volume * 100)}%`, 12, '#5d7771', { stroke: '#faf5e6', strokeThickness: 0 });
    const quieter = addButton(this, w / 2 - 72, h * 0.665, 54, 31, '−', () => {
      this.settings = updateSettings({ volume: Math.max(0, Math.round((this.settings.volume - 0.1) * 10) / 10) });
      this.audio.setVolume(this.settings.volume);
      overlay.destroy();
      this.openSettings();
    }, { fontSize: 18, topColor: 0xe1e7f2, bottomColor: 0xc3d2e6, textColor: '#53677a', textStroke: '#f5f5f4', strokeColor: 0xffffff });
    const louder = addButton(this, w / 2 + 72, h * 0.665, 54, 31, '+', () => {
      this.settings = updateSettings({ volume: Math.min(1, Math.round((this.settings.volume + 0.1) * 10) / 10) });
      this.audio.setVolume(this.settings.volume);
      overlay.destroy();
      this.openSettings();
    }, { fontSize: 18, topColor: 0xe1e7f2, bottomColor: 0xc3d2e6, textColor: '#53677a', textStroke: '#f5f5f4', strokeColor: 0xffffff });
    const unlockNote = addText(this, w / 2, h * 0.71, this.settings.best < 8 ? 'SUNSET AT 8 FLIGHTS  ·  MOONLIT AT 20' : 'NEW SKIES OPEN AS YOU SOAR', 8, '#71817a', { stroke: '#faf5e6', strokeThickness: 0 });
    const close = addButton(this, w / 2, h * 0.77, 112, 33, 'ALL SET', () => overlay.destroy(), {
      fontSize: 13, topColor: 0x6da893, bottomColor: 0x478474, textColor: '#ffffff', textStroke: '#3c7169'
    });
    overlay.add([shade, panel, heading, themeLabel, themeButton, soundButton, musicButton, volumeLabel, quieter, louder, unlockNote, close]);
  }

  update(time, delta) {
    this.updateClouds(delta, 8);
  }

  shutdown() {
    super.shutdown();
    this.scale.off('resize', this.layoutMenu, this);
  }
}
