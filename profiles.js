// Profile Selection
const Profiles = {
    select(profileKey) {
        const profile = PROFILES[profileKey];
        State.settings.activeProfile = profileKey;

        if (profileKey !== 'custom') {
            State.settings.mainCycle = profile.mainCycle;
            State.settings.visualCycle = profile.visualCycle;
            State.settings.hydrationCycle = profile.hydrationCycle;
        }

        document.querySelectorAll('.profile-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.profile === profileKey);
            btn.setAttribute('aria-selected', btn.dataset.profile === profileKey);
        });

        saveData();
        Wellness.resetCycle(false);
        renderSettings();
        Toast.show('👤 Profile Changed', `Switched to ${profile.name} mode`, 'info');
        Audio.playClick();
    }
};
