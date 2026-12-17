# Nakshatra Astronomy Club website

This is a static HTML, CSS, and JavaScript website. There is no build step or package installation. Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Where to edit content

The visible page content is in the HTML file for that page. Find the section you want to change and edit its text, link, or image path there.

| Website page | File |
| --- | --- |
| Home, Spotlight, and observation sessions | `index.html` |
| Objects of Interest | `objects-of-interest.html` |
| Events and calendar | `events.html` |
| Activities Around | `activities-around.html` |
| Advanced Darksky Observatory | `ado.html` |
| Members Area | `members-area.html` |
| Gallery | `gallery.html` |

Each page has a short comment above its editable content. To add another item to a list, copy one nearby `<article>`, `<li>`, or gallery button, then change its content. To remove an item, remove its complete opening and closing tags. Keep the surrounding container and section tags.

### Add a gallery image

Put the image in the existing `gallary/` folder, then copy a gallery button in `gallery.html` and change these three values:

```html
<button class="gallery-item gallery-item--observation" type="button" data-gallery aria-label="View YOUR CAPTION">
  <img src="gallary/your-image.jpeg" alt="Describe what is in the image" loading="lazy">
</button>
```

The gallery viewer reads the image and caption from the HTML. You do not need to edit JavaScript or assign a number.

### Add a slideshow image

In `index.html`, copy one `.hero-carousel-slide` inside `.hero-carousel-track`. Change `data-caption`, the image `src`, and its `alt` text. In `ado.html`, copy one `.ado-gallery-slide` and change its image `src` and `alt` text. JavaScript creates the navigation dots and loop copies automatically. Keep at least one slide in each slideshow.

### Update members, events, or news

- In `members-area.html`, copy a `.member-profile` card for a person. Update the initials, name, role, and description in that card.
- In `events.html`, edit the workshop card, meteor shower cards, or the `<li>` dates and note paragraphs inside each calendar group.
- In `activities-around.html`, copy an `.activity-story` article to add a story. Update its date, image, title, description, source link, and image credit together.

## Shared navigation, footer, and behavior

`script.js` contains the shared navigation labels, form and social links, header, footer, and interactive behavior. Change the `LINK` object near the top when an official form or social URL changes. When a page is added or renamed, update both `nav` and `pageTitle`. Page content belongs in the HTML files.

`main.css` contains all styles. The base layout appears first, followed by the current visual design and page refinements. If a selector appears in both parts, the later rule controls the current appearance. Search for a class name such as `.home-spotlight` to find the relevant rules. Keep the same class names in HTML and CSS when editing content.

## Before publishing

Open every changed page at desktop and phone widths. Check that images load, links open the intended pages, and the menu, slideshows, and gallery viewer still work. The site currently uses historical event and member information; verify new facts with the club before publishing them.
