// Breathing Exercise
const Breathing = {
    active: false,
    phase: 'ready',
    pattern: 'relaxed',
    interval: null,
    counter: 0,

    open() {
        document.getElementById('breathing-overlay').classList.add('active');
    },

    close() {
        document.getElementById('breathing-overlay').classList.remove('active');
        this.stop();
    },

    setPattern(patternKey) {
        this.pattern = patternKey;
        document.querySelectorAll('.breathing-pattern-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.pattern === patternKey);
            btn.setAttribute('aria-checked', btn.dataset.pattern === patternKey);
        });
        if (this.active) {
            this.stop();
        }
        Audio.playClick();
    },

    toggle() {
        if (this.active) {
            this.stop();
        } else {
            this.start();
        }
    },

    start() {
        this.active = true;
        document.getElementById('btn-breathing-toggle').textContent = 'Stop';
        document.getElementById('breathing-counter').style.display = 'block';
        this.runCycle();
    },

    stop() {
        this.active = false;
        if (this.interval) clearTimeout(this.interval);
        document.getElementById('btn-breathing-toggle').textContent = 'Start';
        document.getElementById('breathing-circle').textContent = 'Ready';
        document.getElementById('breathing-circle').classList.remove('inhale', 'exhale');
        document.getElementById('breathing-instruction').textContent = 'Click start to begin a calming breathing exercise';
        document.getElementById('breathing-counter').style.display = 'none';
    },

    runCycle() {
        if (!this.active) return;

        const p = BREATHING_PATTERNS[this.pattern];
        const circle = document.getElementById('breathing-circle');
        const instruction = document.getElementById('breathing-instruction');
        const counter = document.getElementById('breathing-counter');

        // Inhale phase
        circle.classList.add('inhale');
        circle.classList.remove('exhale');
        circle.textContent = 'Inhale';
        instruction.textContent = 'Breathe in slowly through your nose...';
        this.runCounter(p.inhale, counter, () => {
            if (!this.active) return;

            // Hold phase
            if (p.hold > 0) {
                circle.textContent = 'Hold';
                instruction.textContent = 'Hold your breath gently...';
                this.runCounter(p.hold, counter, () => {
                    if (!this.active) return;
                    this.exhalePhase(p, circle, instruction, counter);
                });
            } else {
                this.exhalePhase(p, circle, instruction, counter);
            }
        });
    },

    exhalePhase(p, circle, instruction, counter) {
        circle.classList.remove('inhale');
        circle.classList.add('exhale');
        circle.textContent = 'Exhale';
        instruction.textContent = 'Slowly release through your mouth...';
        this.runCounter(p.exhale, counter, () => {
            if (!this.active) return;

            // Hold after exhale (box breathing)
            if (p.holdAfter > 0) {
                circle.textContent = 'Hold';
                instruction.textContent = 'Hold empty...';
                this.runCounter(p.holdAfter, counter, () => {
                    this.runCycle();
                });
            } else {
                this.runCycle();
            }
        });
    },

    runCounter(seconds, counterEl, callback) {
        this.counter = seconds;
        counterEl.textContent = this.counter;

        const tick = () => {
            if (!this.active) return;
            this.counter--;
            if (this.counter > 0) {
                counterEl.textContent = this.counter;
                this.interval = setTimeout(tick, 1000);
            } else {
                callback();
            }
        };

        this.interval = setTimeout(tick, 1000);
    }
};
