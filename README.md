# Travel Agency Remotion Videos

This project contains reusable Remotion templates for travel-agency marketing videos.
The workflow is intentionally simple: choose a composition, edit its JSON file, and
replace files in that project's media folders.

## Project structure

```text
src/
  templates/       Reusable video templates
  assets/          Shared logos, fonts, music, illustrations and icons
  shared/          Small shared components, animations and utilities
projects/
  <name>/
    images/        Replaceable image files
    videos/        Replaceable video/audio files
    <name>.json    Text, timings and media filenames
```

The current compositions are `AgencyPromo` (hotel) and `UmrahReel` (umrah).
The other project folders are ready for future templates.

## Replace images

Put an image in the matching folder, for example:

```text
projects/umrah/images/logo-transparent.png
```

Then set its filename in `projects/umrah/umrah.json`. Templates resolve the path
from the project name and the `images` folder automatically.

## Replace videos and audio

Put videos or audio files in the matching `videos` folder:

```text
projects/hotel/videos/talking-head.mp4
projects/hotel/videos/hotels.mp4
projects/hotel/videos/script.mp4
```

Update only the filenames in the `media` section of the project's JSON file.
The hotel cutaway timings are also editable in `projects/hotel/hotel.json`.

## Edit text

All text shown by the Umrah template is in `projects/umrah/umrah.json`.
Edit values such as the destination, price, hotel names, benefits and closing text
there. Do not edit the scene components for normal content changes.

## Run the project

```console
npm install
npm run dev
```

Render a composition with:

```console
npx remotion render UmrahReel out/umrah.mp4
```

Use `npm run lint` to run ESLint and TypeScript checks.

## Add a new template

1. Create a folder under `src/templates`, such as `src/templates/turkey`.
2. Create `projects/turkey/turkey.json` with the template's text, timings and media filenames.
3. Add `projects/turkey/images` and `projects/turkey/videos` files.
4. Build the template so it receives its content from the JSON file and resolves media with `projectMedia`.
5. Register the composition in `src/Composition.tsx`.

Keep animation calculations and layout inside the template. Keep replaceable content
inside JSON so non-developers can prepare the next video without changing React code.
