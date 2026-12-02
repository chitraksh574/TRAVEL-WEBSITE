# Travel NZ – Responsive Website

**BACT7503 – Web Programming · Assessment 2: Implementation of a Website to a Client Brief**
Whitecliffe College · Student: Chitraksh (ID 20261141) · Submitted 2 December 2026

A fully responsive four-page Travel NZ website, implemented from the approved Figma design in Assessment 1. Built with semantic HTML5, CSS3 (Flexbox, Grid, media queries) and vanilla JavaScript. No frameworks or libraries.

## Pages

| File | Page | Highlights |
|---|---|---|
| `index.html` | Home | Hero slideshow, featured tours, testimonial slider |
| `tour.html` | Tours | Filter by destination, duration and travel style; sort by price/duration; image lightbox |
| `about.html` | About Us | Company story, "How it works" steps, "Why Travel With Us" cards |
| `contact.html` | Contact | Validated enquiry form, embedded Google Map (`<iframe>`), FAQ accordion |

## Folder structure

```
BACT7503_A2_20261141/
├── index.html
├── tour.html
├── about.html
├── contact.html
├── css/
│   └── styles.css        # single external stylesheet
├── js/
│   └── script.js         # single external script
├── images/               # photos and icons
├── screenshots/          # 12 device screenshots (4 pages × 3 sizes)
├── testing-report.md     # testing report
└── README.md
```

## How to run

No build step or server is needed. Download or clone the folder and open `index.html` in a browser. The Google Map needs an internet connection.

## JavaScript features

- **Hamburger menu (required):** tablet and mobile; desktop shows the full menu and Book Now button. Closes with the icon, close button, Esc or a click outside.
- **Hero slideshow (required):** Home page; arrows, 6-second autoplay, pause on hover, touch swipe.
- **Image lightbox (new feature):** Tour page; full-screen photo view with arrow buttons, arrow keys and Esc.
- **Also included:** testimonial slider, tour filter and sort, contact form error messages, minimum travel date set to today, FAQ accordion.

## Responsive breakpoints

| View | Width | Navigation |
|---|---|---|
| Desktop | above 1024 px | Full menu |
| Tablet | 601–1024 px | Hamburger |
| Mobile | 600 px and below | Hamburger |

## Brief requirements checklist

- [x] Four pages: Home, Tour, About Us, Contact
- [x] Semantic HTML5, descriptive alt text, comments and indentation
- [x] Contact form with HTML validation (`required`, `type="email"`, `minlength`)
- [x] Embedded interactive Google Map (`<iframe>`)
- [x] External CSS only (no inline or embedded styles); Flexbox, Grid and media queries
- [x] Hamburger menu and a slideshow, plus one new JavaScript feature
- [x] External JavaScript only
- [x] Tested on two browsers (Chrome 158 and Edge 158) at desktop, tablet and mobile
- [x] 12 screenshots and a testing report (see `testing-report.md`)

## Testing summary

All 19 planned tests passed in both browsers at all three sizes, after fixing 11 issues found during development. The only cross-browser difference is the native date-picker styling. Full details and screenshots are in [`testing-report.md`](testing-report.md).

## Design note

The Assessment 1 tablet design showed the full menu. The brief requires a hamburger menu on tablet, so tablet now uses the hamburger menu. This is the only deliberate difference from the Figma design.

## Known limitations

- The enquiry form validates and shows a thank-you message on the client side only; it is not connected to an email or backend service.

## Credits

- Design: Travel NZ Figma prototype (Assessment 1)
- References: W3C WAI Forms tutorial, W3C Markup Validation Service, MDN `<iframe>` documentation
