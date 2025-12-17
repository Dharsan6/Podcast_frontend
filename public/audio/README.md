# Audio Files Directory

Place your podcast episode audio files in this directory.

## File Structure

The audio player expects audio files to be placed in:
```
public/audio/
```

## Supported Formats

The HTML5 audio element supports:
- MP3 (.mp3) - Most widely supported
- OGG (.ogg) - Good compression
- WAV (.wav) - Uncompressed, larger files
- M4A (.m4a) - Apple format

## Current Episodes

Based on the podcast data, you need these audio files:

1. `spidey1.mp3` - Spidey-Verse Concept Episode 1
2. `spidey2.mp3` - Spidey-Verse Concept Episode 2
3. `atomic1.mp3` - Atomic Habits Episode 1
4. `zodiac1.mp3` - The Zodiac Killer Episode 1
5. `cinema1.mp3` - Cinema Talks Episode 1
6. `messi1.mp3` - Messi Episode 1
7. `news1.mp3` - Daily News Now Episode 1
8. `laugh1.mp3` - Laugh Out Loud Episode 1
9. `discipline1.mp3` - Stay Disciplined Episode 1
10. `tv1.mp3` - The Greatest TV Shows Episode 1
11. `wonder1.mp3` - Wonders of the World Episode 1
12. `mind1.mp3` - Mindset Mastery Episode 1
13. `tech1.mp3` - Tech Today Episode 1

## Using Online URLs

Alternatively, you can update the `audioUrl` in `src/data/podcasts.js` to use full URLs:
```javascript
audioUrl: "https://example.com/podcast-episode.mp3"
```

## Testing

For testing purposes, you can use free sample audio files or generate test audio using online tools.

