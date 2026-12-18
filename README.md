# Sanjana Sudhank K — Portfolio Website

A responsive personal portfolio website built with semantic HTML5, CSS3, and vanilla JavaScript, featuring a dark editorial layout with accent cards, a layered gradient/grid hero (no personal photo), structured project and skill boxes, and client-side contact form validation.

## Sections & Features
- **Navbar:** Sticky header with section links (`About`, `Projects`, `Skills`) and a `Contact` call-to-action button.
- **Hero Section:** Layered radial-gradient and subtle grid background with headline, role summary, and action buttons.
- **About Section:** Concise introduction covering a CSE and science background across C, Java, Python, and HTML/CSS.
- **Projects Gallery:** Accent-bordered cards highlighting:
  - *Algae Biofilm Air-Purifying System* (Arduino Uno & ESP32 prototypes)
  - *BIS MarkGuard — Standard Mark Misuse Detection* (Python / scikit-learn risk-scoring concept)
  - *UI/UX Design Intern (5-Day Intensive)* (Figma wireframes, flows, and interactive prototypes)
- **Skills Section:** Categorized boxes for **Languages**, **Hardware & IoT**, and **Design & Creative**.
- **Contact Form:** Inline validation in `script.js` for name length, email format, and minimum message length with accessible status feedback.

## Tech Stack
- HTML5
- CSS3 (CSS Variables, Flexbox, CSS Grid, Media Queries, Backdrop Filter)
- Vanilla JavaScript

## Approach & Design Notes
I chose a high-contrast dark theme (`#0d0f12` base with `#161920` surfaces and lime, amber, and violet accents) so project and skill boxes stay easy to scan without relying on a portrait image. Form submissions are intercepted with `event.preventDefault()` to verify inputs client-side before showing status feedback.

## Running Locally
1. Open the project folder in VS Code.
2. Launch `index.html` with **Live Server** (or open it directly in a browser).