# Clear the Clutter

A classroom demonstration of visual crowding for NeuroQuest. A lecturer covering letters on a laptop by hand still broadcasts the full image. Here the cover happens inside the shared page.

[Open the demonstration](https://clear-the-clutter-ten.vercel.app)

## Try it in ten seconds

Keep your eyes on the blue plus. Can you identify the middle letter off to the right? Press **Space** or choose **Hide neighbors**. The R stays in place as the outer letters disappear. Leave it there as long as the discussion takes.

![A fixation mark beside a crowded letter group](evidence/eval/slice-r1/1366-start.png)

## Lead a comparison

Bring back the neighbors. Ask the class what might happen if the letters move farther apart. Select **Wide**, then alternate between the group and the isolated R. **Reset** returns to the opening view. **The science** explains the phenomenon and links to reading.

Seeing a shape at the edge of vision and identifying it can be different tasks. Nearby shapes can interfere with recognition even when the target alone is readable. Viewing distance, gaze and display size affect the experience. Recognizing a repeated R from memory is possible. The lesson collects no answers and estimates no visual threshold. [Scientific background and sources](project/sources.md)

## Run locally

Use Node.js 22.22 or later with npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For verification run `npx playwright install chromium`, then `npm test`, `npm run lint` and `npm run build`. Serve the resulting dist directory as a static site.

## Implementation and evidence

The page uses HTML, CSS and JavaScript. A single target element keeps its coordinates as the neighboring letters move or become hidden. The browser holds the current view in memory. Fonts and icons ship with the page. No accounts, remote inference or datasets are required.

Playwright checked the reveal, spacing, keyboard and reset flows. The [geometry check](evidence/slice/geometry.cjs) exercised 16 viewport widths against the [live build](evidence/slice/live-geometry.txt). These checks establish display behavior. Classroom learning outcomes remain unmeasured.

## Credits

Built for NeuroQuest with Codex assistance for research, design, implementation, testing and writing. Qwen models reviewed screenshots via OpenCode. The project used a pre-existing hackathon workflow for scaffolding and QA. Mobbin provided design references. See the [research and resource credits](project/sources.md) and [bundled licenses](public/licenses).
