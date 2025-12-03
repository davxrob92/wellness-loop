// Audio System
const Audio = {
    ctx: null,

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },

    playClick() {
        if (!State.settings.sound) return;
        this.init();
        this.playTone(800, 0.05, 'sine', 0.1);
    },

    playTick() {
        if (!State.settings.sound) return;
        this.init();
        this.playTone(600, 0.08, 'sine', 0.15);
        setTimeout(() => this.playTone(600, 0.08, 'sine', 0.15), 150);
    },

    playBreakChime() {
        if (!State.settings.sound) return;
        this.init();
        const notes = [523.25, 659.25, 783.99];
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.3, 'sine', 0.15), i * 150);
        });
    },

    playCelebration() {
        if (!State.settings.sound) return;
        this.init();
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.25, 'sine', 0.12), i * 80);
        });
    },

    playTone(freq, duration, type, volume) {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(0, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        osc.start();
        osc.stop(this.ctx.currentTime + duration + 0.1);
    }
};
