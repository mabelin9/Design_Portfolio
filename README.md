# Design Portfolio

A responsive graphic design portfolio built with plain HTML, CSS, and JavaScript so the source stays easy to read and edit.

## Visual direction
- Deep charcoal and near-black surfaces
- Electric lime as the primary accent
- Violet and coral as supporting colors
- Expressive typography, editorial spacing, and graphic project covers
- Responsive navigation and project-category filters

## Featured projects
1. **Oasmizz — Grape Soda:** a colorful, 1960s-inspired psychedelic beverage identity concept.
2. **Planned Parenthood:** a soft yet impactful visual identity concept centered on care, trust, and support.
3. **2D Animation Practice:** links to the original [Behance project](https://www.behance.net/gallery/259901543/Practice-2D-animation-work).
4. **Listening Beyond the Soundprint:** a Spotify listening-data visualization exploration.

The current project covers are CSS-based visual placeholders, not screenshots or reproductions of the finished work. The project descriptions have been expanded using details shared by the designer. The Behance profile is linked, and the known 2D animation project links directly to its original page. Behance did not expose the profile gallery or original project images to the available retrieval tools, so no artwork has been copied or guessed. To complete the visual case studies, add exported images/screenshots from the original Behance projects.

## Source files
- index.html — page content and semantic structure
- styles.css — colors, layout, responsive rules, and project-cover artwork
- script.js — project filters, mobile navigation, and project detail dialogs

## Run locally
Open index.html in a browser. No build tools or dependencies are required. Google Fonts load online, with system-font fallbacks.

## Customize
- Update page title and introductory copy in index.html.
- Change design tokens at the top of styles.css to adjust the palette.
- Update project descriptions in the projectDetails object in script.js.
- Add original project images to the repository and replace the CSS placeholder covers in index.html when the artwork is available.
- Replace CSS placeholder covers with original project images as they become available.
- Behance links are included. No email address or fictional résumé details have been added.

## Hosting
This is a static site and can be hosted with GitHub Pages or connected to Netlify. For GitHub Pages, open Settings → Pages, choose Deploy from a branch, then select main and the root folder.


## Portfolio artwork gallery

The gallery is organized into four requested disciplines:
- **Logo work:** Meowy Speedy logo variations, app icon mockups, and pattern studies.
- **3D work:** night road environment, low-poly diorama, and yellow vehicle model.
- **Posters:** fashion/editorial covers and two schizophrenia-awareness poster studies.
- **Typography:** layout, letterform, and expressive type experiments.

### Uploading the original artwork
Place the 20 uploaded WebP files in `assets/portfolio/` using their original filenames:
- `1000129531.webp` — Night Road (3d)
- `1000129526.webp` — Night Drive (3d)
- `1000129525.webp` — Yellow Car (3d)
- `1000129524.webp` — Good Design — Layout (typography)
- `1000129523.webp` — Design — Letterforms (typography)
- `1000129522.webp` — Letterform Studies (typography)
- `1000129521.webp` — Fashion Editorial (posters)
- `1000129520.webp` — Beauty Editorial (posters)
- `1000129519.webp` — Modern Fashion (posters)
- `1000129518.webp` — Schizophrenia Awareness — Study 01 (posters)
- `1000129517.webp` — Schizophrenia Awareness — Study 02 (posters)
- `1000129516.webp` — Letter Motion Study (typography)
- `1000129515.webp` — Color and Type Study (typography)
- `1000129514.webp` — Playful Letterforms (typography)
- `1000129513.webp` — Meowy Speedy — Color (logo)
- `1000129511.webp` — Meowy Speedy — Monochrome (logo)
- `1000129510.webp` — App Icon Mockup (logo)
- `1000129509.webp` — Pattern System — Dark (logo)
- `1000129508.webp` — Pattern System — Color (logo)
- `1000129507.webp` — Cpt App Icon (logo)

The HTML references these exact paths. Once the image files are committed to this folder, they will appear in the gallery. The gallery uses the uploaded images without cropping them; visitors can open each image at full size.


## Multi-page structure
- `index.html` — homepage and collection directory
- `logo.html` — logo work gallery
- `3d.html` — 3D work gallery
- `posters.html` — poster and editorial gallery
- `typography.html` — typography gallery
- `featured.html` — selected branding, motion, and digital concepts
- `about.html` — about page
- `contact.html` — contact page

Each page shares the same responsive navigation and visual system. The gallery image files still need to be uploaded to `assets/portfolio/` as described above.
