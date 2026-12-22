import Phaser from 'phaser';
import './style.css';
import { BootScene } from './scenes/BootScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { GameScene } from './scenes/GameScene.js';
import { GameOverScene } from './scenes/GameOverScene.js';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#8bdaf6',
  transparent: false,
  antialias: true,
  roundPixels: false,
  resolution: Math.min(window.devicePixelRatio || 1, 2),
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: 480,
    height: 800,
    parent: 'game',
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  render: {
    powerPreference: 'high-performance',
    pixelArt: false
  },
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  scene: [BootScene, MenuScene, GameScene, GameOverScene]
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.scene.isActive('Game')) game.scene.getScene('Game').togglePause();
});
