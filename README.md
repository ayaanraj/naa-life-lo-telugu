# నా Life లో… — Telugu homepage

A responsive, buildless static homepage for the client's YouTube channel. All visitor-facing content is Telugu, preserving the existing channel name. No package installation or backend is needed.

## Preview

From this directory run `python3 -m http.server 8000`, then open http://localhost:8000.

## GitHub Pages

1. Add these files to the client's GitHub repository on the `main` branch.
2. In repository Settings → Pages, select **GitHub Actions** as the source.
3. Push to `main` or manually run **Deploy homepage to GitHub Pages**.

The included workflow publishes only `index.html`, `.nojekyll`, and `assets/`. Relative asset URLs work on both account and repository Pages sites. A branch-based deployment from the repository root also works. Nothing has been deployed by creating these files.

## Client details to replace

Search `index.html` for `[` to find visible placeholders. Replace the host name, biography, personal message, recording method, city, and photography labels with approved client details. Illustrations are custom inline SVG placeholders; replace their containing artwork with real images and meaningful Telugu alt text when supplied. The brand mark is a temporary typographic treatment, not an official logo.

Three existing videos use URLs verified from the channel; their Telugu card headings are editorial summaries. YouTube thumbnails and Google Fonts require an internet connection. Font fallbacks are provided. When guest podcasts are published, replace these cards and update/remove the coming-soon message.

## Enable the Google Form

Copy the iframe `src` from Google Forms' Embed HTML option into `googleFormEmbedUrl` in `assets/config.js`. Use a full `https://docs.google.com/forms/...` URL, not a shortened link. The page will automatically replace the inactive placeholder with the embedded form and an accessible direct link. Until configured, it explicitly says submissions are unavailable and collects no data.

Set the form's questions and confirmation message in Telugu. Check responder access using a signed-out browser and keep response data private. The form and its questions are maintained in Google Forms, not in this website.

## Files

- `index.html`: Telugu content, semantic page sections, placeholder illustrations.
- `assets/styles.css`: cream / earthy red design, mobile layouts, focus styles, reduced-motion support.
- `assets/config.js`: Google Form URL.
- `assets/main.js`: mobile navigation, year, form activation.
- `.github/workflows/pages.yml`: optional automatic Pages deployment.
