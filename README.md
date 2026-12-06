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

Search `index.html` for `[` to find visible placeholders. Replace the host name, biography, personal message, recording method, and city with approved client details. The header and footer use the client-supplied circular channel logo. The hero and host introduction use selected client photographs. The travel section uses an AI-generated outdoor portrait based on the client’s reference photos and an AI-generated image of an Andhra meal served on a banana leaf.

Three existing videos use URLs verified from the channel; their Telugu card headings are editorial summaries. YouTube thumbnails and Google Fonts require an internet connection. Font fallbacks are provided. When guest podcasts are published, replace these cards and update/remove the coming-soon message.

## Contact form

The contact card starts collapsed and loads the Google Form inside the page when first expanded. To switch forms, update the responder link in the contact card in `index.html`. The same link is available to visitors if the embedded form fails to load.

Set the form’s questions and confirmation message in Telugu. Check responder access using a signed-out browser and keep response data private. The form and its questions are maintained in Google Forms.

## Files

- `index.html`: Telugu content and semantic page sections.
- `assets/styles.css`: cream / earthy red design, mobile layouts, focus styles, reduced-motion support.
- `assets/main.js`: mobile navigation, footer year, and on-demand form loading.
- `.github/workflows/pages.yml`: optional automatic Pages deployment.

## Selected client assets

Optimized JPEG copies are in `assets/images/`; the original WhatsApp files are preserved in the project root. Only the optimized copies are included by the deployment workflow.

| Website placement | Original file |
| --- | --- |
| Header/footer logo | WhatsApp Image 2026-11-28 at 18.15.13 (3).jpeg |
| Hero doorway portrait | WhatsApp Image 2026-11-28 at 18.15.13 (6).jpeg |
| Host introduction portrait | WhatsApp Image 2026-11-28 at 18.13.32 (1).jpeg |
| Travel portrait reference | WhatsApp Image 2026-11-28 at 18.13.32 (2).jpeg |

Name, biography, and recording details remain placeholders. Existing video thumbnails retain their verified video associations.
