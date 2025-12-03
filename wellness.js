// Wellness Actions
const Wellness = {
    toggleCheck(key) {
        State.checks[key] = !State.checks[key];
        const item = document.querySelector(`.check-item[data-key="${key}"]`);
        item.classList.toggle('checked', State.checks[key]);
        item.setAttribute('aria-checked', State.checks[key]);

        if (State.checks[key]) {
            Audio.playClick();
            item.querySelector('.check-circle').textContent = '✓';
        } else {
            item.querySelector('.check-circle').textContent = this.getIcon(key);
        }

        this.updateCompletion();
    },

    getIcon(key) {
        const icons = { eyes: '👁️', posture: '🧘', hydration: '💧', mental: '🧠' };
        return icons[key];
    },

    updateCompletion() {
        const total = 4;
        const done = Object.values(State.checks).filter(Boolean).length;
        const text = document.getElementById('completion-text');
        text.textContent = `${done}/${total} complete`;
        text.classList.toggle('complete', done === total);

        if (done === total) {
            this.celebrate();
        }
    },

    celebrate() {
        State.history.push({
            timestamp: new Date().toISOString(),
            date: new Date().toISOString().split('T')[0]
        });
        saveData();

        const card = document.getElementById('timer-card');
        card.classList.remove('alert-state');
        card.classList.add('celebrating');
        setTimeout(() => card.classList.remove('celebrating'), 1000);

        Audio.playCelebration();
        Toast.show('🎉 Wellness Complete!', 'Great job taking care of yourself', 'success');

        setTimeout(() => this.resetCycle(false), 1500);

        renderStats();
        renderHeatmap();
    },

    resetCycle(manual = false) {
        State.mainRemaining = State.settings.mainCycle * 60;
        State.visualRemaining = State.settings.visualCycle * 60;
        State.breakReady = false;
        State.checks = { eyes: false, posture: false, hydration: false, mental: false };

        document.querySelectorAll('.check-item').forEach(item => {
            item.classList.remove('checked');
            item.setAttribute('aria-checked', 'false');
            const key = item.dataset.key;
            item.querySelector('.check-circle').textContent = this.getIcon(key);
        });

        document.getElementById('completion-text').textContent = '0/4 complete';
        document.getElementById('completion-text').classList.remove('complete');
        document.getElementById('timer-card').classList.remove('alert-state');
        document.title = 'Wellness Loop | Health Reminder Dashboard';

        if (manual) {
            Toast.show('🔄 Cycle Restarted', 'Timer has been reset', 'info');
            Audio.playClick();
        }

        render();
    },

    togglePause() {
        State.paused = !State.paused;
        if (State.paused) {
            Toast.show('⏸ Timer Paused', 'Take your time', 'info');
        } else {
            Toast.show('▶ Timer Resumed', 'Back to work!', 'info');
        }
        Audio.playClick();
        render();
    },

    snooze() {
        State.mainRemaining = 5 * 60; // 5 minutes
        State.breakReady = false;
        document.getElementById('timer-card').classList.remove('alert-state');
        document.title = 'Wellness Loop | Health Reminder Dashboard';
        Toast.show('💤 Snoozed', '5 more minutes of focus time', 'info');
        Audio.playClick();
        render();
    },

    logManual() {
        State.history.push({
            timestamp: new Date().toISOString(),
            date: new Date().toISOString().split('T')[0],
            manual: true
        });
        saveData();
        Toast.show('📝 Break Logged', 'Manual break recorded', 'success');
        Audio.playClick();
        this.resetCycle(false);
        renderStats();
        renderHeatmap();
    }
};
