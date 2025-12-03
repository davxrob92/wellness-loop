#!/bin/bash

echo "Building Wellness Loop..."

# Create temporary files for CSS and JS
CSS_FILE=$(mktemp)
JS_FILE=$(mktemp)

# Concatenate CSS files
{
    echo "/* === variables.css === */"
    cat variables.css
    echo ""
    echo ""
    echo "/* === base.css === */"
    cat base.css
    echo ""
    echo ""
    echo "/* === components.css === */"
    cat components.css
    echo ""
    echo ""
    echo "/* === animations.css === */"
    cat animations.css
} > "$CSS_FILE"

# Concatenate JS files
{
    echo "/* === config-data.js === */"
    cat config-data.js
    echo ""
    echo ""
    echo "/* === state.js === */"
    cat state.js
    echo ""
    echo ""
    echo "/* === storage.js === */"
    cat storage.js
    echo ""
    echo ""
    echo "/* === timer.js === */"
    cat timer.js
    echo ""
    echo ""
    echo "/* === audio.js === */"
    cat audio.js
    echo ""
    echo ""
    echo "/* === notifications.js === */"
    cat notifications.js
    echo ""
    echo ""
    echo "/* === wellness.js === */"
    cat wellness.js
    echo ""
    echo ""
    echo "/* === hydration.js === */"
    cat hydration.js
    echo ""
    echo ""
    echo "/* === stretches.js === */"
    cat stretches.js
    echo ""
    echo ""
    echo "/* === breathing.js === */"
    cat breathing.js
    echo ""
    echo ""
    echo "/* === profiles.js === */"
    cat profiles.js
    echo ""
    echo ""
    echo "/* === settings.js === */"
    cat settings.js
    echo ""
    echo ""
    echo "/* === data.js === */"
    cat data.js
    echo ""
    echo ""
    echo "/* === events.js === */"
    cat events.js
    echo ""
    echo ""
    echo "/* === main.js === */"
    cat main.js
} > "$JS_FILE"

# Use awk to replace placeholders
awk '
/\/\* CSS_PLACEHOLDER \*\// {
    while ((getline line < "'"$CSS_FILE"'") > 0) {
        print line
    }
    next
}
/\/\* JS_PLACEHOLDER \*\// {
    while ((getline line < "'"$JS_FILE"'") > 0) {
        print line
    }
    next
}
{ print }
' template.html > wellness_loop_built.html

# Clean up
rm "$CSS_FILE" "$JS_FILE"

echo "✓ Built: wellness_loop_built.html"
echo "  CSS: 4 files"
echo "  JS: 14 files"
