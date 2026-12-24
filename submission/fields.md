# NeuroQuest submission

## Project name

Clear the Clutter

## Elevator pitch

Can you see a letter without being able to name it? Press Space to remove its neighbors while the letter stays still. Explore visual crowding together on a shared screen.

## About the project

### Inspiration

Try covering part of your laptop screen with your hand while teaching online. Your students still see everything. That simple problem got us thinking about a classic demonstration by Pelli and Tillman. Can a class explore what happens when clutter disappears, even if everyone is looking at a different screen?

### What it does

Look at the blue plus. Without looking away, try to identify the middle letter on the right. Press Space or click **Hide neighbors**. The H and K disappear. The R stays in place. Pause here and ask the class what changed. Bring the neighbors back, select **Wide**, then ask whether the extra space helped.

### Scientific background

In peripheral vision, nearby objects can interfere with our ability to identify a target even when we can detect it. This is visual crowding. The separation between letters matters, as does how far the target lies from where we look. The lesson lets a teacher vary separation while keeping the fixation mark and target still. It illustrates a perceptual effect without assigning it to a single brain region.

### How we built it

We used HTML, CSS and JavaScript to keep the target anchored independently of the outside letters. The page remembers the spacing when the neighbors disappear. A teacher can pause as long as needed, restore the group and repeat the comparison. The science panel explains why people may see different things.

### Challenges we ran into

Centering a whole line of text can move the target when characters disappear. Even a small shift would give students another reason to look away from the plus. We checked the positions of the fixation mark and target before and after each change with Playwright.

### Accomplishments

The live demonstration kept the target and fixation mark in place across 16 viewport widths. We also compared the teaching task with a hand cover and Cognitive Train's timed identification task. A physical cover stays local to the presenter. The timed task moves on to an answer screen. Our page lets the audience inspect the isolated letter until the presenter chooses to continue. Prepared slides can also switch with a key, but the teacher would need to prepare each spacing in advance.

### What we learned

A classroom discussion needs time to look again. It also needs room for someone to say “I saw no difference.” Gaze, screen size, viewing distance and remembering the R can all affect the experience. We verified browser behavior only. We collected no student responses, measured no individual thresholds and made no estimate of learning gains.

### What's next

We would like to compare the lesson with prepared slides in a teacher-led walkthrough and explore a fresh target for repeat demonstrations.

### References and credits

Our sources include Bouma on letter separation, Pelli and Tillman on object recognition, and Whitney and Levi on visual crowding. [Scientific references and software credits](https://github.com/Georgefifth/clear-the-clutter/blob/master/project/sources.md)

We built this lesson during NeuroQuest using a pre-existing hackathon workflow for scaffolding and verification. Mobbin provided interface references. Codex assisted with research, design, implementation, tests and writing. Qwen reviewed screenshots through OpenCode. Sound generated the English narration for the [recorded walkthrough](https://github.com/Georgefifth/clear-the-clutter/blob/master/submission/assets/demo.mp4). The lesson runs locally in the browser without AI inference.

## Built with

HTML, CSS, JavaScript, Vite, Lucide, Playwright, Remotion

## Try it out

- [Open the lesson](https://clear-the-clutter-ten.vercel.app)
- [Explore the source code](https://github.com/Georgefifth/clear-the-clutter/)

## Video

[Watch or download the narrated walkthrough](https://github.com/Georgefifth/clear-the-clutter/blob/master/submission/assets/demo.mp4)

## Image gallery

Use thumbnail.png as the cover.

| File | Caption |
| --- | --- |
| gallery-01.png | Keep looking at the blue plus. Can you identify the middle letter off to the right? |
| gallery-02.png | Press Space to hide the outer letters. The R stays still while the class discusses what changed. |
| gallery-03.png | Bring the neighbors back and select Wide. Does more space help? |
| gallery-04.png | Explore why people may see different things and follow the links to the science behind the lesson. |
