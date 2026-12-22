export class Bird {
  constructor(scene, x, y) {
    this.scene = scene;
    this.sprite = scene.physics.add.sprite(x, y, 'bird', 1);
    this.sprite.setScale(0.57);
    this.sprite.body.setCircle(19, 43, 29);
    this.sprite.body.setAllowGravity(false);
    this.sprite.setDepth(10);
    this.sprite.play('bird-flap');
    this.sprite.body.setVelocity(0, 0);
    this.velocityY = 0;
    this.gravity = 1480;
    this.flapVelocity = -440;
    this.dead = false;
    this.sprite.setBlendMode(Phaser.BlendModes.NORMAL);
  }

  flap() {
    if (this.dead) return;
    this.velocityY = this.flapVelocity;
    this.sprite.setScale(0.62, 0.53);
    this.scene.tweens.add({
      targets: this.sprite,
      scaleX: 0.57,
      scaleY: 0.57,
      duration: 150,
      ease: 'Back.Out'
    });
    this.scene.emitFlapParticles(this.sprite.x, this.sprite.y);
    this.scene.audio.play('flap');
  }

  update(deltaSeconds) {
    if (this.dead) return;
    this.velocityY = Math.min(this.velocityY + this.gravity * deltaSeconds, 820);
    this.sprite.y += this.velocityY * deltaSeconds;
    this.sprite.rotation = Phaser.Math.Clamp(this.velocityY / 760, -0.38, 1.25);
    this.sprite.body.updateFromGameObject();
  }

  destroy() {
    this.sprite.destroy();
  }
}
