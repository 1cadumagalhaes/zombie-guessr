#!/bin/bash

# Rename files in each game directory
for dir in static/assets/games/*/; do
    cd "$dir"
    
    # Rename images to 1.ext, 2.ext, etc.
    counter=1
    for file in *.jpg *.jpeg *.png *.webp; do
        [ -f "$file" ] || continue
        ext="${file##*.}"
        mv "$file" "$counter.$ext"
        ((counter++))
    done
    
    # Rename sounds to 1.ext, 2.ext, etc.
    counter=1
    for file in *.mp3 *.ogg; do
        [ -f "$file" ] || continue
        ext="${file##*.}"
        mv "$file" "$counter.$ext"
        ((counter++))
    done
    
    cd - > /dev/null
done
