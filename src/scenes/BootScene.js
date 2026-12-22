import { WorldScene } from './WorldScene.js';
import { getSettings } from '../settings.js';

export class BootScene extends WorldScene {
  constructor() {
    super('Boot');
  }

  create() {
    super.create();
    this.registry.set('theme', getSettings().theme);
    this.scene.start('Menu');
  }
}
