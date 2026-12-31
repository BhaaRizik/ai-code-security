#!/bin/sh
# Renders a concept deck with the current theme: render.sh chosen | layouts
cd "$(dirname "$0")/.." || exit 1
D="design-concepts/$1"
cp source/styles/*.css "$D/source/styles/"; cp source/scripts/00-presenter.js source/scripts/01-interactions.js "$D/source/scripts/"; cp source/deck.json "$D/source/deck.json"
node ~/presentation-architect/engine/bin/pa.mjs build "$D" && node ~/presentation-architect/engine/bin/pa.mjs qa "$D"
