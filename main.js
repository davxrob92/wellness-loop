// App Initialization

function init() {
    loadData();
    renderTimeline();
    renderHeatmap();
    renderStats();
    renderSettings();
    renderHydration();
    renderStretch();
    setQuote();
    startTimer();
    requestNotificationPermission();
    setupEventListeners();

    // Check for day change (reset hydration)
    checkDayChange();
    setInterval(checkDayChange, 60000);
}

// Start App
document.addEventListener('DOMContentLoaded', init);
