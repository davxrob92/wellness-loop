// Motivational Quotes
const QUOTES = [
    { text: "Your body is your most precious tool. Take care of it, and it will take care of you.", author: "Your Wellness Loop" },
    { text: "Movement is medicine for creating change in a person's physical, emotional, and mental states.", author: "Carol Welch" },
    { text: "The greatest wealth is health.", author: "Virgil" },
    { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
    { text: "Rest when you're weary. Refresh and renew yourself.", author: "Ralph Marston" },
    { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
    { text: "Sitting is the new smoking. Stand up for your health.", author: "Dr. James Levine" },
    { text: "Your eyes are your windows to the world. Rest them often.", author: "Your Wellness Loop" },
    { text: "A five-minute break can save you hours of fatigue.", author: "Your Wellness Loop" },
    { text: "Hydration is the foundation of focus and energy.", author: "Your Wellness Loop" },
    { text: "Small consistent actions create lasting change.", author: "Your Wellness Loop" },
    { text: "Your future self will thank you for the breaks you take today.", author: "Your Wellness Loop" }
];

// Stretch Library
const STRETCHES = [
    { name: "Neck Roll", icon: "🧘", instruction: "Slowly roll your head in a circle, 5 times each direction. Keep shoulders relaxed.", duration: 30 },
    { name: "Shoulder Shrugs", icon: "💪", instruction: "Raise shoulders to ears, hold for 3 seconds, then release. Repeat 10 times.", duration: 30 },
    { name: "Wrist Circles", icon: "🤲", instruction: "Extend arms and rotate wrists slowly in circles. 10 times each direction.", duration: 20 },
    { name: "Standing Stretch", icon: "🙆", instruction: "Stand up, reach arms overhead, interlace fingers and stretch upward. Hold.", duration: 20 },
    { name: "Seated Spinal Twist", icon: "🔄", instruction: "Sit tall, twist torso to the right, hold chair back. Repeat on left side.", duration: 30 },
    { name: "Chest Opener", icon: "🫁", instruction: "Clasp hands behind back, squeeze shoulder blades together, lift chest.", duration: 20 },
    { name: "Forward Fold", icon: "🙇", instruction: "Stand and slowly fold forward, letting arms hang. Bend knees if needed.", duration: 30 },
    { name: "Hip Flexor Stretch", icon: "🦵", instruction: "Stand, step one foot back into a lunge, push hips forward gently.", duration: 40 },
    { name: "Ankle Circles", icon: "🦶", instruction: "Lift one foot, rotate ankle in circles. 10 each direction, then switch.", duration: 30 },
    { name: "Eye Palming", icon: "👀", instruction: "Rub palms together until warm, cup over closed eyes. Breathe deeply.", duration: 30 }
];

// Work Mode Profiles
const PROFILES = {
    focus: { name: "Deep Focus", mainCycle: 90, visualCycle: 20, hydrationCycle: 60 },
    light: { name: "Light Tasks", mainCycle: 30, visualCycle: 15, hydrationCycle: 30 },
    custom: { name: "Custom", mainCycle: 60, visualCycle: 20, hydrationCycle: 45 }
};

// Breathing Patterns
const BREATHING_PATTERNS = {
    relaxed: { name: "4-4-4 Relaxed", inhale: 4, hold: 4, exhale: 4, holdAfter: 0 },
    calming: { name: "4-7-8 Calming", inhale: 4, hold: 7, exhale: 8, holdAfter: 0 },
    box: { name: "4-4-4-4 Box", inhale: 4, hold: 4, exhale: 4, holdAfter: 4 }
};
