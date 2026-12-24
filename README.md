# goit-js-hw-09

Homework #9 for the **JavaScript** block of the GoIT course: an image gallery
with a modal window and a feedback form that saves its input to `localStorage`.
The project is built with [Vite](https://vite.dev/).

Live page: <https://vladyslav-humenskyi.github.io/goit-js-hw-09/>

## Pages

### Home: `src/index.html`

Navigation with links to the gallery and the form.

### Gallery: `src/1-gallery.html`

- The markup for nine images is generated from an array of objects in
  `src/js/1-gallery.js` and inserted into `ul.gallery` in one go.
- Clicking a thumbnail opens the full-size image in a
  [GLightbox](https://github.com/biati-digital/glightbox) modal window, with the
  image description as a caption. Navigation loops around.

### Form: `src/2-form.html`

- As the user types, the `email` and `message` values (with leading and trailing
  spaces trimmed) are saved to `localStorage` under the `feedback-form-state`
  key.
- After a page reload, the saved values are restored into the fields.
- If at least one field is empty on submit, the alert `Fill please all fields`
  is shown.
- If both fields are filled in, the data is logged to the console, and the form
  and storage are cleared. Nothing is sent to a server.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install     # install dependencies
npm run dev     # dev server, usually http://localhost:5173
npm run build   # production build into dist/
npm run preview # preview the production build locally
```

## Structure

```text
src/
├── index.html        # home page with navigation
├── 1-gallery.html    # gallery page
├── 2-form.html       # form page
├── css/
│   └── styles.css    # styles for all pages
└── js/
    ├── 1-gallery.js  # gallery logic
    └── 2-form.js     # form logic
```

Every `.html` file in the root of `src/` is added to the build automatically
(see `vite.config.js`).

## Tech stack

- HTML5, CSS3
- JavaScript (ES modules, DOM API, events, Web Storage API)
- [Vite](https://vite.dev/) with `postcss-sort-media-queries`
- [GLightbox](https://github.com/biati-digital/glightbox)
- Prettier for code formatting

## Design

The form and its states are styled after the
[Figma mockup](https://www.figma.com/design/fdSDWW3WJ8iocI666vcE9n/HW-JavaScript--Copy-?node-id=3-992)
(Homework 9 page). The Montserrat font is loaded from Google Fonts.

## Deployment

On every push to the `main` branch, GitHub Actions
(`.github/workflows/deploy.yml`) builds the project and publishes it to GitHub
Pages. For this to work, **Settings → Pages → Source** must be set to **GitHub
Actions**.
