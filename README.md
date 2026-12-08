# Food Sense

A responsive food-blog page built with plain HTML and CSS. No framework, no build step, no JavaScript, no external libraries.

## Files

- `index.html`: the page markup, with the icons as inline SVG
- `style.css`: layout, type and the responsive breakpoints
- `images/`: the five photos the page uses

## Run it

Open `index.html` in a browser, or serve the folder with any static server.

## Notes

- Every colour is a custom property declared on `:root`, and the rules use those properties only.
- The menu toggle and the tab row work without JavaScript: a checkbox drives the slide-down panel and radio buttons drive the active tab.
- There are no comments in the source.

## Responsive behaviour

- Narrow phones (under 400px): a thin utility bar on top, the round logo centred with a menu button, the hero caption and its dark bar under the photo, and the cards in one column.
- Phones and tablets (600px and up): the top bar shows the logo with Browse / My Lists / Recipes and a "More" button that slides down the rest of the menu, the hero becomes a wide banner with the caption sitting on its bottom edge, the tab row appears, and the cards sit four across.
- Desktop (1000px and up): the sidebar returns with the full nav, the "Let's stay in touch" block and the popular posts list; the hero caption floats over the photo bottom left and the cards stay four across.

Every image is a file in `images/`; the page loads nothing from outside the repository.
