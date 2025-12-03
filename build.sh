#!/bin/bash

# Build script for Wellness Loop

echo "Building Wellness Loop..."

# Read template
TEMPLATE=$(<template.html)

# Concatenate CSS files
CSS=""
CSS="${CSS}/* === variables.css === */\n$(<variables.css)\n\n"
CSS="${CSS}/* === base.css === */\n$(<base.css)\n\n"
CSS="${CSS}/* === components.css === */\n$(<components.css)\n\n"
CSS="${CSS}/* === animations.css === */\n$(<animations.css)"

# Concatenate JS files
JS=""
JS="${JS}/* === state.js === */\n$(<state.js)\n\n"
JS="${JS}/* === storage.js === */\n$(<storage.js)\n\n"
JS="${JS}/* === timer.js === */\n$(<timer.js)\n\n"
JS="${JS}/* === audio.js === */\n$(<audio.js)\n\n"
JS="${JS}/* === notifications.js === */\n$(<notifications.js)\n\n"
JS="${JS}/* === wellness.js === */\n$(<wellness.js)\n\n"
JS="${JS}/* === hydration.js === */\n$(<hydration.js)\n\n"
JS="${JS}/* === stretches.js === */\n$(<stretches.js)\n\n"
JS="${JS}/* === breathing.js === */\n$(<breathing.js)\n\n"
JS="${JS}/* === profiles.js === */\n$(<profiles.js)\n\n"
JS="${JS}/* === settings.js === */\n$(<settings.js)\n\n"
JS="${JS}/* === data.js === */\n$(<data.js)\n\n"
JS="${JS}/* === events.js === */\n$(<events.js)\n\n"
JS="${JS}/* === main.js === */\n$(<main.js)"

# Create output by replacing placeholders
OUTPUT="${TEMPLATE//\/* CSS_PLACEHOLDER *\//$CSS}"
OUTPUT="${OUTPUT//\/* JS_PLACEHOLDER *\//$JS}"

# Write output
echo -e "$OUTPUT" > wellness_loop_built.html

echo "✓ Built: wellness_loop_built.html"
echo "  CSS: 4 files"
echo "  JS: 14 files"
