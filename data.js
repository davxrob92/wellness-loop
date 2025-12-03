// Data Export/Import/Reset
const Data = {
    export() {
        const blob = new Blob([JSON.stringify({
            settings: State.settings,
            history: State.history,
            hydrationHistory: State.hydrationHistory,
            todayWaterCount: State.todayWaterCount
        }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wellness_loop_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        Toast.show('📦 Exported', 'Your data has been downloaded', 'success');
    },

    import(input) {
        const file = input.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            try {
                const data = JSON.parse(reader.result);
                State.settings = { ...DEFAULT_SETTINGS, ...data.settings };
                State.history = data.history || [];
                State.hydrationHistory = data.hydrationHistory || [];
                State.todayWaterCount = data.todayWaterCount || 0;
                saveData();
                renderSettings();
                renderStats();
                renderHeatmap();
                renderHydration();
                Wellness.resetCycle(false);
                Toast.show('📥 Imported', 'Your data has been restored', 'success');
            } catch (e) {
                Toast.show('❌ Error', 'Failed to import data', 'warning');
            }
        };
        reader.readAsText(file);
        input.value = '';
    },

    reset() {
        if (!confirm('Are you sure you want to reset all data? This cannot be undone.')) return;
        localStorage.removeItem(STORAGE_KEY);
        State.settings = { ...DEFAULT_SETTINGS };
        State.history = [];
        State.hydrationHistory = [];
        State.todayWaterCount = 0;
        renderSettings();
        renderStats();
        renderHeatmap();
        renderHydration();
        Wellness.resetCycle(false);
        Toast.show('🔄 Reset', 'All data has been cleared', 'info');
    }
};

// Stats & Heatmap Rendering
function renderStats() {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const todayCount = State.history.filter(h => h.date === today).length;
    const weekCount = State.history.filter(h => new Date(h.timestamp) >= weekAgo).length;
    const totalCount = State.history.length;

    // Calculate streak
    let streak = 0;
    let checkDate = new Date(today);
    while (true) {
        const dateStr = checkDate.toISOString().split('T')[0];
        if (State.history.some(h => h.date === dateStr)) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }

    document.getElementById('stat-today').textContent = todayCount;
    document.getElementById('stat-week').textContent = weekCount;
    document.getElementById('stat-streak').textContent = streak;
    document.getElementById('stat-total').textContent = totalCount;
}

function renderHeatmap() {
    const container = document.getElementById('heatmap-grid');
    container.innerHTML = '';

    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    // Get start of 4 weeks ago (start from Sunday)
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 27 - startDate.getDay());

    for (let i = 0; i < 28; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];
        const count = State.history.filter(h => h.date === dateStr).length;
        const isToday = dateStr === todayStr;

        const cell = document.createElement('div');
        cell.className = 'heatmap-cell';

        if (count >= 4) cell.classList.add('level-4');
        else if (count >= 3) cell.classList.add('level-3');
        else if (count >= 2) cell.classList.add('level-2');
        else if (count >= 1) cell.classList.add('level-1');

        if (isToday) cell.classList.add('today');

        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = `${dateStr}: ${count} breaks`;
        cell.appendChild(tooltip);

        container.appendChild(cell);
    }
}

function renderTimeline() {
    // Legacy - now using heatmap
}
