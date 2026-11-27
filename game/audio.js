/* Original synthesized woodland pulse and small, responsive sound cues. */
const Sound = {
  enabled: false, context: null, beat: 0, clock: 0,
  unlock() {
    if (!this.context) this.context = new (window.AudioContext || window.webkitAudioContext)();
    this.context.resume();
  },
  tone(frequency, length, type = 'sine', volume = .06, slide = 1) {
    if (!this.enabled || !this.context) return;
    const t = this.context.currentTime;
    const oscillator = this.context.createOscillator();
    const envelope = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, t);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, frequency * slide), t + length);
    envelope.gain.setValueAtTime(volume, t);
    envelope.gain.exponentialRampToValueAtTime(.0001, t + length);
    oscillator.connect(envelope).connect(this.context.destination);
    oscillator.start(t); oscillator.stop(t + length);
  },
  cue(name) {
    if (name === 'corn') { this.tone(740, .12, 'sine'); setTimeout(() => this.tone(990, .16), 75); }
    if (name === 'dash') this.tone(180, .23, 'triangle', .12, 4);
    if (name === 'hit') this.tone(140, .35, 'sawtooth', .08, .3);
    if (name === 'warn') this.tone(560, .15, 'square', .025, .7);
    if (name === 'win') [392,494,587,784].forEach((f,i) => setTimeout(() => this.tone(f,.4,'triangle',.09), i*130));
    if (name === 'lose') this.tone(260,.8,'triangle',.1,.25);
  },
  update(dt) {
    this.clock -= dt;
    if (this.clock > 0) return;
    this.clock = .27;
    const melody = [392,0,494,587,0,494,440,0,349,0,440,523,0,440,392,294];
    const note = melody[this.beat % melody.length];
    if (note) this.tone(note, .18, 'triangle', .022);
    if (this.beat % 4 === 0) this.tone(this.beat % 16 < 8 ? 98 : 87.3, .28, 'sine', .045);
    this.beat++;
  }
};
