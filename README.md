# The Silk Road website

A one-page site that plays the Unity WebGL build of The Silk Road in a framed window.

## Files

- `index.html`, `style.css`, `site.js`: the page.
- `assets/`: map and city art used by the page.
- `Build/`: the game. Rebuild it in Unity with **Silk Road > Build Web Version**; that replaces this folder.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

## Publishing on GitHub Pages

1. Create a GitHub repository and put the contents of this folder at its root
   (or in a `docs/` folder).
2. In the repository, open **Settings > Pages**, choose **Deploy from a branch**, pick your branch
   and the folder (`/ (root)` or `/docs`), and save.
3. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

The build is uncompressed on purpose: GitHub Pages can't serve Unity's pre-compressed `.br` / `.gz`
files, and it gzips the files itself.

## Testing locally

Browsers won't run the game from a file on disk. Serve the folder instead, for example:

```
python -m http.server 8000
```

then open http://localhost:8000.
