# Quantum Meme Lab

A self-contained, no-build static parody site. It uses only local HTML, CSS, and JavaScript: no dependencies, backend, analytics, wallet connection, token, or transaction links. The observation counter is in-memory and resets when the page is reloaded.

## Preview locally

Open `index.html` in a browser, or serve the repository root with any static file server and visit `/quantum-meme-lab/`.

## Free hosting with Cloudflare Pages

The source repository is private. Cloudflare Pages can build from a private GitHub repository and serve the static website publicly on a free `pages.dev` address.

1. Make sure the `quantum-meme-lab/` folder is on the repository's `main` branch.
2. In Cloudflare, open **Workers & Pages > Create application > Pages > Connect to Git**. Authorize Cloudflare to access the private `babbie101/portfolio` repository.
3. Select `main` as the production branch. Set **Framework preset** to **None**, leave **Build command** empty, leave **Root directory** as `/`, and set **Build output directory** to `quantum-meme-lab`.
4. Create and deploy the Pages project. Cloudflare will show its public URL in the form `https://<project-name>.pages.dev/`; pick `babbie101-quantum-meme-lab` as the project name if available. Future commits to `main` will trigger a new deployment.

The Cloudflare Pages URL is separate from the GitHub Pages URL. GitHub Pages from this private repository requires an eligible paid GitHub plan.
