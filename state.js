// Constants
const STORAGE_KEY = 'wellness_loop_data_v2';
const OUTER_CIRCUMFERENCE = 2 * Math.PI * 110;
const INNER_CIRCUMFERENCE = 2 * Math.PI * 95;

// Default settings
const DEFAULT_SETTINGS = {
    mainCycle: 60,
    visualCycle: 20,
    hydrationCycle: 45,
    waterGoal: 8,
    sound: true,
    notifications: true,
    hydrationReminders: true,
    activeProfile: 'custom',
    stretchPrepTime: 5
};

// App State
const State = {
    settings: { ...DEFAULT_SETTINGS },
    history: [],
    hydrationHistory: [],
    checks: { eyes: false, posture: false, hydration: false, mental: false },
    mainRemaining: 60 * 60,
    visualRemaining: 20 * 60,
    hydrationRemaining: 45 * 60,
    breakReady: false,
    paused: false,
    tickInterval: null,
    currentStretchIndex: 0,
    todayWaterCount: 0
};
