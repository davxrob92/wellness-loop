// Timer Logic

function startTimer() {
    if (State.tickInterval) clearInterval(State.tickInterval);
    State.tickInterval = setInterval(tick, 1000);
}

function tick() {
    if (State.paused) return;

    // Main cycle
    if (!State.breakReady) {
        State.mainRemaining = Math.max(0, State.mainRemaining - 1);
    }

    // Visual cycle
    State.visualRemaining = Math.max(0, State.visualRemaining - 1);

    // Hydration cycle
    if (State.settings.hydrationReminders) {
        State.hydrationRemaining = Math.max(0, State.hydrationRemaining - 1);
    }

    // Check visual alert
    if (State.visualRemaining === 0) {
        triggerVisualAlert();
        State.visualRemaining = State.settings.visualCycle * 60;
    }

    // Check hydration alert
    if (State.hydrationRemaining === 0 && State.settings.hydrationReminders) {
        triggerHydrationAlert();
        State.hydrationRemaining = State.settings.hydrationCycle * 60;
    }

    // Check main alert
    if (State.mainRemaining === 0 && !State.breakReady) {
        State.breakReady = true;
        triggerMainAlert();
    }

    render();
}

function render() {
    // Main timer display
    const mainMins = Math.floor(State.mainRemaining / 60).toString().padStart(2, '0');
    const mainSecs = (State.mainRemaining % 60).toString().padStart(2, '0');
    document.getElementById('timer-main').textContent = `${mainMins}:${mainSecs}`;

    // Visual timer display
    const visMins = Math.floor(State.visualRemaining / 60).toString().padStart(2, '0');
    const visSecs = (State.visualRemaining % 60).toString().padStart(2, '0');
    document.getElementById('timer-sub-value').textContent = `${visMins}:${visSecs}`;

    // Hydration timer display
    const hydMins = Math.floor(State.hydrationRemaining / 60).toString().padStart(2, '0');
    const hydSecs = (State.hydrationRemaining % 60).toString().padStart(2, '0');
    document.getElementById('hydration-timer').textContent = `Next reminder in ${hydMins}:${hydSecs}`;

    // Ring progress
    const mainProgress = (State.mainRemaining / (State.settings.mainCycle * 60)) * OUTER_CIRCUMFERENCE;
    const visProgress = (State.visualRemaining / (State.settings.visualCycle * 60)) * INNER_CIRCUMFERENCE;

    document.getElementById('ring-outer').style.strokeDasharray = `${mainProgress} ${OUTER_CIRCUMFERENCE}`;
    document.getElementById('ring-inner').style.strokeDasharray = `${visProgress} ${INNER_CIRCUMFERENCE}`;

    // Urgency states
    const mainUrgent = State.mainRemaining < 5 * 60;
    const visUrgent = State.visualRemaining < 2 * 60;

    const ringOuter = document.getElementById('ring-outer');
    ringOuter.classList.toggle('urgent', (mainUrgent || State.breakReady) && !State.paused);
    ringOuter.classList.toggle('paused', State.paused);
    document.getElementById('ring-inner').classList.toggle('approaching', visUrgent);
    document.getElementById('timer-sub').classList.toggle('approaching', visUrgent);

    // Status indicators
    const statusDot = document.getElementById('status-dot');
    const statusText = document.getElementById('status-text');
    const badge = document.getElementById('timer-badge');
    const card = document.getElementById('timer-card');
    const snoozeRow = document.getElementById('snooze-row');
    const pauseBtn = document.getElementById('btn-pause');

    // Update pause button
    pauseBtn.innerHTML = State.paused ? '▶ Resume' : '⏸ Pause';
    pauseBtn.setAttribute('aria-label', State.paused ? 'Resume timer' : 'Pause timer');

    if (State.paused) {
        statusDot.classList.add('paused');
        statusDot.classList.remove('warning', 'alert');
        statusText.textContent = 'Paused';
        badge.textContent = 'Paused';
        badge.classList.add('paused');
        badge.classList.remove('warning');
        card.classList.remove('alert-state');
        snoozeRow.style.display = 'none';
    } else if (State.breakReady) {
        statusDot.classList.add('alert');
        statusDot.classList.remove('warning', 'paused');
        statusText.textContent = 'Break Required';
        badge.textContent = 'Break Time!';
        badge.classList.add('warning');
        badge.classList.remove('paused');
        card.classList.add('alert-state');
        snoozeRow.style.display = 'flex';
    } else if (mainUrgent) {
        statusDot.classList.add('warning');
        statusDot.classList.remove('alert', 'paused');
        statusText.textContent = 'Almost There';
        badge.textContent = 'Approaching';
        badge.classList.add('warning');
        badge.classList.remove('paused');
        card.classList.remove('alert-state');
        snoozeRow.style.display = 'none';
    } else {
        statusDot.classList.remove('warning', 'alert', 'paused');
        statusText.textContent = 'Running';
        badge.textContent = 'Active';
        badge.classList.remove('warning', 'paused');
        card.classList.remove('alert-state');
        snoozeRow.style.display = 'none';
    }
}

function triggerMainAlert() {
    Toast.show('🧘 Time for a wellness break!', 'Complete your break checklist', 'warning');
    Audio.playBreakChime();
    showNotification('Wellness Break', 'Time to stand, stretch, and rest your eyes!');
    flashTitle();
}

function triggerVisualAlert() {
    Toast.show('👁️ Eye Break', '20-20-20: Look 20ft away for 20 seconds', 'info');
    Audio.playTick();
}

function triggerHydrationAlert() {
    Toast.show('💧 Hydration Reminder', 'Time to drink some water!', 'info');
    Audio.playTick();
    showNotification('Stay Hydrated', 'Time to drink a glass of water!');
}
