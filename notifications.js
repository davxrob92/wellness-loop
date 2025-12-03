// Toast Notifications
const Toast = {
    show(title, message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        `;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }
};

// Browser Notifications
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default' && State.settings.notifications) {
        Notification.requestPermission();
    }
}

function showNotification(title, body) {
    if (!State.settings.notifications) return;
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
            body,
            icon: '🌿',
            requireInteraction: true
        });
    }
}

// Title Flash
let titleFlashInterval = null;
function flashTitle() {
    const original = document.title;
    let flash = true;

    if (titleFlashInterval) clearInterval(titleFlashInterval);

    titleFlashInterval = setInterval(() => {
        if (!State.breakReady) {
            clearInterval(titleFlashInterval);
            document.title = original;
            return;
        }
        document.title = flash ? '⚠️ BREAK TIME!' : original;
        flash = !flash;
    }, 1000);
}

// Daily Quote
function setQuote() {
    const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    document.getElementById('motivation-text').textContent = `"${quote.text}"`;
    document.getElementById('motivation-author').textContent = `— ${quote.author}`;
}
