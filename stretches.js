// Stretch Suggestions (Card)
const Stretches = {
    next() {
        State.currentStretchIndex = (State.currentStretchIndex + 1) % STRETCHES.length;
        this.render();
        Audio.playClick();
    },

    render() {
        const stretch = STRETCHES[State.currentStretchIndex];
        document.getElementById('stretch-icon').textContent = stretch.icon;
        document.getElementById('stretch-name').textContent = stretch.name;
        document.getElementById('stretch-instruction').textContent = stretch.instruction;
        document.getElementById('stretch-duration').textContent = `${stretch.duration} seconds`;
        document.getElementById('stretch-badge').textContent = stretch.name;
    }
};

function renderStretch() {
    Stretches.render();
}

// Stretch Guide Overlay
const StretchGuide = {
    index: 0,
    timerActive: false,
    timerInterval: null,
    timerValue: 0,
    prepPhase: false,
    prepTime: 5,

    open() {
        document.getElementById('stretch-overlay').classList.add('active');
        this.render();
    },

    close() {
        document.getElementById('stretch-overlay').classList.remove('active');
        this.stopTimer();
    },

    prev() {
        this.index = (this.index - 1 + STRETCHES.length) % STRETCHES.length;
        this.stopTimer();
        this.render();
        Audio.playClick();
    },

    next() {
        this.index = (this.index + 1) % STRETCHES.length;
        this.stopTimer();
        this.render();
        Audio.playClick();
    },

    render() {
        const stretch = STRETCHES[this.index];
        document.getElementById('guide-stretch-icon').textContent = stretch.icon;
        document.getElementById('guide-stretch-name').textContent = stretch.name;
        document.getElementById('guide-stretch-instruction').textContent = stretch.instruction;
        document.getElementById('guide-stretch-timer').textContent = stretch.duration;
        this.timerValue = stretch.duration;
        this.prepPhase = false;

        // Clear phase indicator
        const phaseEl = document.getElementById('stretch-phase-indicator');
        if (phaseEl) phaseEl.textContent = '';
    },

    toggleTimer() {
        if (this.timerActive) {
            this.stopTimer();
        } else {
            this.startTimer();
        }
    },

    startTimer() {
        this.timerActive = true;
        this.prepPhase = true;
        this.prepTime = State.settings.stretchPrepTime || 5;
        this.timerValue = this.prepTime;

        document.getElementById('btn-stretch-timer').textContent = 'Stop';

        // Update phase indicator
        const phaseEl = document.getElementById('stretch-phase-indicator');
        if (phaseEl) {
            phaseEl.textContent = 'Get Ready...';
            phaseEl.className = 'stretch-phase-indicator prep';
        }

        // Add prep class to timer
        const timerEl = document.getElementById('guide-stretch-timer');
        if (timerEl) timerEl.classList.add('prep-phase');

        Audio.playClick(); // Initial beep

        this.timerInterval = setInterval(() => {
            this.timerValue--;

            if (this.prepPhase && this.timerValue <= 0) {
                // Transition from prep to stretch phase
                this.prepPhase = false;
                const stretch = STRETCHES[this.index];
                this.timerValue = stretch.duration;

                // Update display with new stretch timer
                document.getElementById('guide-stretch-timer').textContent = this.timerValue;

                // Update phase indicator
                if (phaseEl) {
                    phaseEl.textContent = 'Hold Stretch';
                    phaseEl.className = 'stretch-phase-indicator active';
                }

                // Remove prep class, add active class
                if (timerEl) {
                    timerEl.classList.remove('prep-phase');
                    timerEl.classList.add('active-phase');
                }

                Audio.playCelebration(); // Transition sound

            } else if (!this.prepPhase && this.timerValue <= 0) {
                // Stretch complete
                this.stopTimer();
                Audio.playCelebration();
                Toast.show('✅ Stretch Complete!', 'Great job!', 'success');
                setTimeout(() => this.next(), 1000);
            } else {
                // Normal countdown - update display
                document.getElementById('guide-stretch-timer').textContent = this.timerValue;
            }
        }, 1000);
    },

    stopTimer() {
        this.timerActive = false;
        this.prepPhase = false;
        if (this.timerInterval) clearInterval(this.timerInterval);
        document.getElementById('btn-stretch-timer').textContent = 'Start Timer';

        const stretch = STRETCHES[this.index];
        this.timerValue = stretch.duration;
        document.getElementById('guide-stretch-timer').textContent = stretch.duration;

        // Clear phase indicator and classes
        const phaseEl = document.getElementById('stretch-phase-indicator');
        if (phaseEl) phaseEl.textContent = '';

        const timerEl = document.getElementById('guide-stretch-timer');
        if (timerEl) {
            timerEl.classList.remove('prep-phase', 'active-phase');
        }
    }
};
