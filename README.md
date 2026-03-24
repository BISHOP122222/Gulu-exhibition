# UMU Fleet Presentation Website

This project includes a static presentation website with a cinematic, scroll-driven experience for live demos and GitHub Pages hosting.

## Files

- `index.html`: presentation shell
- `styles.css`: layout, visual system, and animations
- `content.js`: centralized pitch copy and asset references
- `script.js`: section rendering, navigation, hash routing, and count-up behavior
- `scripts/prepare_web_assets.py`: crops the labeled screenshots into web-ready assets
- `site-assets/`: generated website assets

## Local Preview

1. Generate the cropped website assets:

   ```powershell
   @'
   from scripts.prepare_web_assets import main
   main()
   '@ | python -
   ```

2. Start a simple static server from the project root:

   ```powershell
   python -m http.server 8000
   ```

3. Open `http://localhost:8000`.

## GitHub Pages

This site is built with plain HTML, CSS, and JavaScript, so it can be hosted directly on GitHub Pages.

1. Push the repository to a repo under `BISHOP122222`.
2. In GitHub, open `Settings` -> `Pages`.
3. Under `Build and deployment`, choose `Deploy from a branch`.
4. Select the branch you pushed and choose the root folder `/`.
5. Save, then wait for GitHub Pages to publish the site.

Because the site uses relative asset paths, it will work from a repository subpath on `github.io`.
