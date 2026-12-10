# ngohamah.github.io

Personal portfolio of Ngoh Rodney Amah, a data & analytics engineer.

Built with React, Vite, GSAP (ScrollTrigger), Lenis and Motion. Pushing to `main` deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

## Develop

```bash
npm install
npm run dev
```

## Edit content

All copy (projects, experience, archive and stats) lives in `src/data.js`. Images live in `public/img/`.

## Credits

Photography is from [Unsplash](https://unsplash.com) (Unsplash License), by Alex G. Fischer, Austin Hervias, Vadim Art, Ed Robertson, Cosmin Andrei Buzamat, Joshua Chehov, Luke Heibert, FlyD, Tasha Kostyuk, jonakoh, Rafi Mohammed, Nicholas Szewczyk, Tyler, John Adams and Protais Benjamin MUGENZI.

## CV

The CV's LaTeX source is in `cv/`. That folder is git-ignored, so it stays local and is never pushed to GitHub. The site serves the compiled copy from `public/Ngoh-Rodney-Amah-CV.pdf`.

After editing `cv/NgohRodneyAmah_CV_Platform_Data_Security_Architect.tex`:

```bash
npm run cv     # compile with Tectonic (brew install tectonic) and copy the PDF into public/
git add public/Ngoh-Rodney-Amah-CV.pdf && git commit -m "Update CV" && git push
```

The CV link's `?v=` tag is computed from the PDF at build time, so visitors always get the latest version without any manual change.
