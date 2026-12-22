export class PipePair {
  constructor(scene, x, centerY, gap) {
    this.scene = scene;
    this.x = x;
    this.scored = false;
    this.width = 76;
    this.topEnd = centerY - gap / 2;
    this.bottomStart = centerY + gap / 2;

    this.topBody = scene.add.image(x, this.topEnd, 'pipe-body').setOrigin(0.5, 1);
    this.bottomBody = scene.add.image(x, this.bottomStart, 'pipe-body').setOrigin(0.5, 0);
    this.topBody.setDisplaySize(76, this.topEnd);
    this.bottomBody.setDisplaySize(76, scene.groundY - this.bottomStart + 20);
    this.topCap = scene.add.image(x, this.topEnd, 'pipe-cap').setOrigin(0.5, 1).setFlipY(true);
    this.bottomCap = scene.add.image(x, this.bottomStart, 'pipe-cap').setOrigin(0.5, 0);
    this.topCap.setDisplaySize(90, 31);
    this.bottomCap.setDisplaySize(90, 31);
    [this.topBody, this.bottomBody, this.topCap, this.bottomCap].forEach(item => item.setDepth(4));
  }

  update(deltaSeconds, speed) {
    this.x -= speed * deltaSeconds;
    this.topBody.x = this.bottomBody.x = this.topCap.x = this.bottomCap.x = this.x;
  }

  containsPoint(x, y) {
    const overlapsPipe = x + 25 > this.x - 45 && x - 25 < this.x + 45;
    return overlapsPipe && (y - 24 < this.topEnd || y + 24 > this.bottomStart);
  }

  destroy() {
    this.topBody.destroy();
    this.bottomBody.destroy();
    this.topCap.destroy();
    this.bottomCap.destroy();
  }
}
