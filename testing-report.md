# Testing Report: Travel NZ Responsive Website

| | |
|---|---|
| **Student** | Chitraksh |
| **Student ID** | 20261141 |
| **Course** | BACT7503 – Web Programming |
| **Assessment** | Assessment 2 – Implementation of a Website to a Client Brief |
| **Submission folder** | `BACT7503_A2_20261141` |
| **College** | Whitecliffe College |
| **Date submitted** | 2 December 2026 |

---

## 1. Introduction

This report documents the testing of the Travel NZ website, built from the approved Figma design in Assessment 1. The four pages (Home, Tour, About Us, Contact) use semantic HTML5, one CSS file (`css/styles.css`) and one JavaScript file (`js/script.js`). Testing was done in two browsers at desktop, tablet and mobile sizes.

Testing covered layout and responsiveness, navigation, JavaScript features, form validation, the Google Map, images and accessibility. Every issue found is listed in [Section 4](#4-issues-found-and-how-they-were-resolved) with its cause and fix. The 12 required screenshots are in [Section 6](#6-screenshot-evidence).

### JavaScript features implemented

| Feature | Where | Description |
|---|---|---|
| Hamburger menu (required) | All pages | Shown on tablet and mobile. Desktop shows the full menu and Book Now button. |
| Hero slideshow (required) | Home | Previous/Next arrows, autoplay every 6 s, pauses on hover and responds to touch swipe. A testimonial slider is also on the Home page. |
| **Image lightbox (new feature, not in Assessment 1)** | Tour | Clicking a tour photo opens it full screen, with arrow buttons, left/right arrow keys, and Esc to close. |
| Supporting scripts | Tour, Contact | Tour sorting and filtering, contact form error messages, minimum travel date, FAQ accordion. |

---

## 2. Test environment

| Item | Details |
|---|---|
| Browser 1 | Google Chrome 158 (158.0.8127.88, stable, November 2026) |
| Browser 2 | Microsoft Edge 158 (158.0.4370.45, stable, November 2026) |
| Computer | Windows 11 laptop |
| Desktop view | 1440 px wide (matches Figma desktop frame) |
| Tablet view | 768 px wide (matches Figma tablet frame) |
| Mobile view | 390 px wide (matches Figma mobile frame) |
| Method | Browser developer tools in responsive/device mode, with full-page screenshots |
| CSS breakpoints | Desktop above 1024 px, tablet 601–1024 px, mobile 600 px and below |

---

## 3. Test plan and results

Each test was run in both browsers at all three sizes.

| ID | Page | What was tested | Expected result | Result |
|---|---|---|---|---|
| T01 | All | Navigation links | Every link opens the right page; current page is marked | Pass |
| T02 | All | Hamburger menu (tablet, mobile) | Opens and closes with the icon, close button, Esc and a click outside | Pass |
| T03 | All | Hamburger hidden on desktop | Full menu and Book Now button show above 1024 px | Pass |
| T04 | Home | Hero slideshow arrows | Slides move left and right; arrows turn white at first and last slide | Pass |
| T05 | Home | Slideshow autoplay | Advances every 6 s and pauses on hover | Pass |
| T06 | Home | Slideshow swipe (touch) | Swiping changes slides on a touch screen | Pass |
| T07 | Home | Testimonial arrows | Previous/next show a different review | Pass |
| T08 | Tour | Tour filter | Destination, Duration and Travel Style hide non-matching tours; count updates | Pass |
| T09 | Tour | Sort by | Price and duration sorting reorder the cards | Pass |
| T10 | Tour | No results message | Shown when no tour matches the filters | Pass |
| T11 | Tour | Lightbox (new feature) | Photo opens large; arrows, arrow keys and Esc work | Pass (after fix 1) |
| T12 | Contact | Required fields | Empty Name, Email or Message shows an error and does not submit | Pass |
| T13 | Contact | Email format | An address without `@` shows an email error | Pass |
| T14 | Contact | Successful submit | Valid form shows the thank-you message and clears | Pass |
| T15 | Contact | Google Map iframe | Map loads, can be dragged and zoomed; Open in map link works | Pass (after fix 9) |
| T16 | Contact | FAQ accordion | Clicking a question opens its answer and closes the others | Pass |
| T17 | All | Layout at 1440, 768, 390 px | No overlapping text, no sideways scrolling, images not stretched | Pass |
| T18 | All | Images load | No broken images; all have alt text | Pass |
| T19 | All | Keyboard use | All links, buttons and fields reachable with Tab and show a focus outline | Pass |

---

## 4. Issues found and how they were resolved

Eleven issues were found while building and testing.

| # | Page / view | Issue | Cause | Fix |
|---|---|---|---|---|
| 1 | Tour, all views | After sorting, the lightbox opened photos in the wrong order (first card showed "3 / 6") | Script saved the photo list once on page load, before sorting moved the cards | Lightbox now reads the cards in their current page order each time it opens |
| 2 | About, all views | "How it works" steps showed browser numbers "1. 2. 3." beside the red number circles | Default list numbering on the `ol` | Removed with `list-style: none` |
| 3 | Contact, all views | FAQ section sat directly against the footer | Contact page has no banner before the footer, unlike other pages | Added bottom padding to FAQ (100 px desktop, 80 px tablet, 60 px mobile) |
| 4 | Home, tablet | Testimonial image and card pushed right and squeezed | Extra padding on top of the container padding | Removed the extra padding so it lines up with the 40 px page margin |
| 5 | All, desktop | Current-page link showed a red underline not in the Figma design | Active-link style added during build | Underline kept for hover only |
| 6 | Contact, all views | Browser pop-up error messages differed between browsers and were hard to read | Default browser validation bubbles | Kept `required`, `type="email"` and `minlength`, and added clear messages under each field with JavaScript |
| 7 | Contact, all views | Travel dates allowed a date in the past | Date field had no minimum | JavaScript sets the earliest date to today |
| 8 | All, tablet | Tablet design showed the full menu, but the brief requires a hamburger on tablet | Difference between Assessment 1 design and the brief | Tablet now uses the hamburger menu |
| 9 | Contact, tablet and mobile | Map area was blank in full-page screenshots; only "Open in map" showed | The iframe uses `loading="lazy"` and had not loaded when the capture was taken | Scrolled the map into view before capturing; the map loads in both browsers when scrolled to |
| 10 | About, all views | In "Why Travel With Us" the fourth card repeated the third ("We Support The Whole Journey") | Card copied from the third and text not changed | Replaced with "We Keep Groups Small" and its own description |
| 11 | Contact and Home | Placeholder text left in: phone number `+64 0204XXXXXX`, a mis-formatted email, and "Optional Tour Name" in the testimonial | Placeholder content from the Figma file carried into the HTML | Replaced with the same phone and email as the footer, and a real tour name in the testimonial |

---

## 5. Cross-browser results

| Page | View | Chrome 158 | Edge 158 | Notes |
|---|---|---|---|---|
| Home | Desktop | Pass | Pass | Same in both |
| Home | Tablet | Pass | Pass | Same in both |
| Home | Mobile | Pass | Pass | Same in both |
| Tour | Desktop | Pass | Pass | Same in both |
| Tour | Tablet | Pass | Pass | Same in both |
| Tour | Mobile | Pass | Pass | Filters stack in one column in both |
| About Us | Desktop | Pass | Pass | Same in both |
| About Us | Tablet | Pass | Pass | Same in both |
| About Us | Mobile | Pass | Pass | Same in both |
| Contact | Desktop | Pass | Pass | Date picker uses each browser's own style; works the same |
| Contact | Tablet | Pass | Pass | Date picker uses each browser's own style; works the same |
| Contact | Mobile | Pass | Pass | Date picker uses each browser's own style; works the same |

**Conclusion:** all four pages and all JavaScript features (hamburger menu, slideshow, testimonial slider, tour filter and sorting, lightbox, form validation, FAQ accordion) behave consistently in Chrome 158 and Edge 158 on desktop, tablet and mobile. The only visible difference is the native date picker, which each browser styles itself.

---

## 6. Screenshot evidence

Twelve full-page screenshots, one per page at each size. Desktop views were captured in Chrome at 1440 px, tablet at 768 px and mobile at 390 px.

### Home page
| Desktop (1440 px) | Tablet (768 px) | Mobile (390 px) |
|---|---|---|
| ![Home desktop](screenshots/home-desktop.jpg) | ![Home tablet](screenshots/home-tablet.jpg) | ![Home mobile](screenshots/home-mobile.jpg) |

### Tour page
| Desktop (1440 px) | Tablet (768 px) | Mobile (390 px) |
|---|---|---|
| ![Tour desktop](screenshots/tour-desktop.jpg) | ![Tour tablet](screenshots/tour-tablet.jpg) | ![Tour mobile](screenshots/tour-mobile.jpg) |

### About Us page
| Desktop (1440 px) | Tablet (768 px) | Mobile (390 px) |
|---|---|---|
| ![About desktop](screenshots/about-desktop.jpg) | ![About tablet](screenshots/about-tablet.jpg) | ![About mobile](screenshots/about-mobile.jpg) |

### Contact page
| Desktop (1440 px) | Tablet (768 px) | Mobile (390 px) |
|---|---|---|
| ![Contact desktop](screenshots/contact-desktop.png) | ![Contact tablet](screenshots/contact-tablet.png) | ![Contact mobile](screenshots/contact-mobile.png) |

> The map area appears blank in the Contact screenshots because of the lazy-loaded iframe (see issue 9).

---

## 7. Code quality and accessibility checks

| Check | How it was checked | Result |
|---|---|---|
| Semantic HTML5 | Each page uses `header`, `nav`, `main`, `section`, `footer` and one `h1` | Pass |
| Alt text | Every content image has descriptive alt text; decorative icons use empty alt | Pass |
| External files only | No inline styles, `<style>` tags or inline scripts; one `styles.css` and one `script.js` | Pass |
| File structure | `index.html`, `tour.html`, `about.html`, `contact.html` with `css/`, `js/`, `images/`; meaningful class names such as `site-header`, `tour-card` | Pass |
| Responsive layout | Flexbox and CSS Grid with media queries at 1024 px and 600 px | Pass |
| Form validation | `required`, `type="email"` and `minlength` on the Contact form | Pass |
| Keyboard and screen readers | Visible focus outline; menu, slideshow, lightbox and FAQ use ARIA labels and states | Pass |
| Reduced motion | Animations turn off for users who choose reduced motion | Pass |
| HTML validator | Each page run through validator.w3.org | Pass |
| CSS validator | `styles.css` run through jigsaw.w3.org/css-validator | Pass |

---

## 8. Conclusion

The Travel NZ site follows the Assessment 1 design across all four pages and three screen sizes. The required hamburger menu and Home page slideshow work in both Chrome and Edge, and the added Tour page lightbox lets visitors view tour photos without leaving the page. Eleven issues were found during testing, mostly minor layout, content and script-order errors; all were fixed and retested in both browsers.

The only difference from the Assessment 1 design is the tablet navigation, which now uses the hamburger menu as the brief requires. With more time, I would run user testing with real travellers on their phones and connect the enquiry form to an email service.

---

## 9. References

Whitecliffe. (2026). *BACT7503 Assessment 1: User research, UI design and responsive prototype* [Unpublished coursework].

World Wide Web Consortium. (n.d.). *Forms tutorial*. Web Accessibility Initiative. https://www.w3.org/WAI/tutorials/forms/

World Wide Web Consortium. (n.d.). *Markup validation service*. https://validator.w3.org/

MDN Web Docs. (n.d.). *\<iframe\>: The inline frame element*. Mozilla. https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe
