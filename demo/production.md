# Recording notes

The selected opening models the difference between a local cover and the shared screen. The domain-specific graphic directly shows that distinction. The live browser recording begins after the introductory question. A schematic then explains the browser implementation. The final live reset leads into the public link.

The opening question and walkthrough use Sound narration, with a noticeable change in timbre between the opening line and the walkthrough. English subtitles follow the recorded wording. The visual story uses a silent background to keep the fixation instruction easy to follow.

## Build environment

The shared demo-recorder installation supplies Remotion and its primitives through local symlinks in demo/remotion. Run the live capture from the root with the installed recorder and demo/scenes.cjs. Use session-lesson.webm from the capture after removing the first 0.65 seconds of browser setup. The renderer expects that footage as live.mp4, the display typeface as display.woff2 and the normalized speech as voice-only.m4a under demo/remotion/public. Run bash demo/remotion/render.sh. Local audio and continuation files are private. The final export and English caption track are in submission/assets.
