// Event Listeners and Keyboard Shortcuts

function setupEventListeners() {
    // Header buttons
    document.getElementById('btn-settings').addEventListener('click', Settings.open);
    document.getElementById('btn-breathing').addEventListener('click', Breathing.open);
    document.getElementById('btn-stretch').addEventListener('click', StretchGuide.open);
    
    // Timer controls
    document.getElementById('btn-restart').addEventListener('click', () => Wellness.resetCycle(true));
    document.getElementById('btn-pause').addEventListener('click', () => Wellness.togglePause());
    document.getElementById('btn-snooze').addEventListener('click', () => Wellness.snooze());
    document.getElementById('btn-log-manual').addEventListener('click', () => Wellness.logManual());

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            Settings.close();
            Breathing.close();
            StretchGuide.close();
        }
        // Space to pause/resume when not in overlay
        if (e.key === ' ' && !document.querySelector('.settings-overlay.active')) {
            e.preventDefault();
            Wellness.togglePause();
        }
    });

    // Close overlays on backdrop click
    document.getElementById('settings-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'settings-overlay') Settings.close();
    });
    document.getElementById('breathing-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'breathing-overlay') Breathing.close();
    });
    document.getElementById('stretch-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'stretch-overlay') StretchGuide.close();
    });

    // Handle toggle keyboard interaction
    document.querySelectorAll('.toggle').forEach(toggle => {
        toggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle.click();
            }
        });
    });

    // Handle water glass keyboard interaction
    document.querySelectorAll('.water-glass').forEach(glass => {
        glass.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                glass.click();
            }
        });
    });
}
