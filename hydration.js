// Hydration Tracker
const Hydration = {
    toggle(glassNum) {
        const glasses = document.querySelectorAll('.water-glass');
        const glass = document.querySelector(`.water-glass[data-glass="${glassNum}"]`);
        
        if (glass.classList.contains('filled')) {
            // Unfill this and all glasses after it
            for (let i = glassNum; i <= State.settings.waterGoal; i++) {
                const g = document.querySelector(`.water-glass[data-glass="${i}"]`);
                if (g) {
                    g.classList.remove('filled');
                    g.setAttribute('aria-checked', 'false');
                }
            }
            State.todayWaterCount = glassNum - 1;
        } else {
            // Fill this and all glasses before it
            for (let i = 1; i <= glassNum; i++) {
                const g = document.querySelector(`.water-glass[data-glass="${i}"]`);
                if (g) {
                    g.classList.add('filled');
                    g.setAttribute('aria-checked', 'true');
                }
            }
            State.todayWaterCount = glassNum;
        }

        // Reset hydration timer when logging water
        State.hydrationRemaining = State.settings.hydrationCycle * 60;

        saveData();
        this.render();
        Audio.playClick();

        if (State.todayWaterCount >= State.settings.waterGoal) {
            Toast.show('💧 Hydration Goal Met!', 'Great job staying hydrated today!', 'success');
            Audio.playCelebration();
        }
    },

    render() {
        document.getElementById('hydration-count').textContent = State.todayWaterCount;
        document.getElementById('hydration-badge').textContent = `${State.todayWaterCount}/${State.settings.waterGoal}`;

        // Update glasses display
        for (let i = 1; i <= 8; i++) {
            const glass = document.querySelector(`.water-glass[data-glass="${i}"]`);
            if (glass) {
                if (i <= State.settings.waterGoal) {
                    glass.style.display = 'block';
                    glass.classList.toggle('filled', i <= State.todayWaterCount);
                    glass.setAttribute('aria-checked', i <= State.todayWaterCount);
                } else {
                    glass.style.display = 'none';
                }
            }
        }
    }
};

function renderHydration() {
    Hydration.render();
}
