// Data Persistence

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const data = JSON.parse(saved);
            State.settings = { ...DEFAULT_SETTINGS, ...data.settings };
            State.history = data.history || [];
            State.hydrationHistory = data.hydrationHistory || [];
            State.todayWaterCount = data.todayWaterCount || 0;
        }
    } catch (e) {
        console.error('Failed to load data:', e);
    }
    State.mainRemaining = State.settings.mainCycle * 60;
    State.visualRemaining = State.settings.visualCycle * 60;
    State.hydrationRemaining = State.settings.hydrationCycle * 60;

    // Update profile buttons
    document.querySelectorAll('.profile-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.profile === State.settings.activeProfile);
        btn.setAttribute('aria-selected', btn.dataset.profile === State.settings.activeProfile);
    });
}

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            settings: State.settings,
            history: State.history,
            hydrationHistory: State.hydrationHistory,
            todayWaterCount: State.todayWaterCount
        }));
    } catch (e) {
        console.error('Failed to save data:', e);
    }
}

function checkDayChange() {
    const today = new Date().toISOString().split('T')[0];
    const lastDate = localStorage.getItem('wellness_last_date');
    if (lastDate !== today) {
        State.todayWaterCount = 0;
        localStorage.setItem('wellness_last_date', today);
        renderHydration();
    }
}
