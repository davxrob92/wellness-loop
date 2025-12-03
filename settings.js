// Settings Panel
const Settings = {
    open() {
        document.getElementById('settings-overlay').classList.add('active');
    },

    close() {
        document.getElementById('settings-overlay').classList.remove('active');
    },

    toggle(key) {
        State.settings[key] = !State.settings[key];
        this.renderToggles();
        saveData();

        if (key === 'notifications' && State.settings.notifications) {
            requestNotificationPermission();
        }
    },

    adjust(key, delta) {
        const limits = {
            mainCycle: { min: 5, max: 120 },
            visualCycle: { min: 5, max: 60 },
            hydrationCycle: { min: 15, max: 120 },
            waterGoal: { min: 4, max: 12 },
            stretchPrepTime: { min: 3, max: 15 }
        };

        const limit = limits[key];
        State.settings[key] = Math.max(limit.min, Math.min(limit.max, State.settings[key] + delta));

        const elementIds = {
            mainCycle: 'setting-main-cycle',
            visualCycle: 'setting-visual-cycle',
            hydrationCycle: 'setting-hydration-cycle',
            waterGoal: 'setting-water-goal',
            stretchPrepTime: 'setting-stretch-prep-time'
        };

        document.getElementById(elementIds[key]).textContent = State.settings[key];

        // Mark as custom profile when manually adjusting
        if (['mainCycle', 'visualCycle', 'hydrationCycle'].includes(key)) {
            State.settings.activeProfile = 'custom';
            document.querySelectorAll('.profile-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.profile === 'custom');
                btn.setAttribute('aria-selected', btn.dataset.profile === 'custom');
            });
        }

        saveData();

        if (key === 'waterGoal') {
            renderHydration();
        } else {
            Wellness.resetCycle(false);
        }
    },

    renderToggles() {
        const toggles = {
            'toggle-sound': 'sound',
            'toggle-notifications': 'notifications',
            'toggle-hydration': 'hydrationReminders'
        };

        Object.entries(toggles).forEach(([id, key]) => {
            const toggle = document.getElementById(id);
            toggle.classList.toggle('active', State.settings[key]);
            toggle.setAttribute('aria-checked', State.settings[key]);
        });
    }
};

function renderSettings() {
    document.getElementById('setting-main-cycle').textContent = State.settings.mainCycle;
    document.getElementById('setting-visual-cycle').textContent = State.settings.visualCycle;
    document.getElementById('setting-hydration-cycle').textContent = State.settings.hydrationCycle;
    document.getElementById('setting-water-goal').textContent = State.settings.waterGoal;
    document.getElementById('setting-stretch-prep-time').textContent = State.settings.stretchPrepTime;
    Settings.renderToggles();
}
