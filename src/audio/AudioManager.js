import { getSettings } from '../settings.js';

const NOTES = {
  flap: [500, 720],
  score: [740, 990, 1240],
  hit: [210, 135],
  ground: [170, 105, 78],
  gameover: [392, 330, 247],
  button: [500, 650],
  medal: [580, 780, 1040]
};

export class AudioManager {
  constructor() {
    this.context = null;
    this.master = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.musicGain = null;
  }

  unlock() {
    if (!this.context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return false;
      this.context = new AudioContext();
      this.master = this.context.createGain();
      const settings = getSettings();
      this.master.gain.value = settings.muted ? 0 : settings.volume;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === 'suspended') this.context.resume();
    return true;
  }

  tone(frequency, duration, type = 'sine', volume = 0.12, delay = 0) {
    if (!this.unlock() || getSettings().muted) return;
    const start = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  play(name) {
    const notes = NOTES[name];
    if (!notes) return;
    notes.forEach((note, index) => {
      this.tone(note, name === 'hit' ? 0.16 : 0.12, name === 'hit' ? 'triangle' : 'sine', 0.11, index * 0.055);
    });
  }

  setMuted(muted) {
    if (!this.unlock()) return;
    this.master.gain.setTargetAtTime(muted ? 0 : getSettings().volume, this.context.currentTime, 0.035);
  }

  setVolume(volume) {
    if (!this.unlock()) return;
    this.master.gain.setTargetAtTime(getSettings().muted ? 0 : volume, this.context.currentTime, 0.035);
  }

  startMusic() {
    if (this.musicTimer || !getSettings().music || !this.unlock()) return;
    this.musicGain = this.context.createGain();
    this.musicGain.gain.value = 0.035;
    this.musicGain.connect(this.master);
    const notes = [392, 494, 587, 494, 440, 523, 659, 523];
    this.musicTimer = window.setInterval(() => {
      if (getSettings().muted || !this.context || this.context.state !== 'running') return;
      const oscillator = this.context.createOscillator();
      const noteGain = this.context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = notes[this.musicStep++ % notes.length];
      noteGain.gain.setValueAtTime(0.0001, this.context.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.22, this.context.currentTime + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + 0.55);
      oscillator.connect(noteGain);
      noteGain.connect(this.musicGain);
      oscillator.start();
      oscillator.stop(this.context.currentTime + 0.6);
    }, 480);
  }

  stopMusic() {
    if (this.musicTimer) window.clearInterval(this.musicTimer);
    this.musicTimer = null;
    if (this.musicGain && this.context) {
      this.musicGain.gain.setTargetAtTime(0, this.context.currentTime, 0.04);
      this.musicGain = null;
    }
  }
}
