# SRI BALAJI AUTOS — 3D Scroll-Animated Business Website

A cinematic, scroll-driven 3D website built for **Sri Balaji Autos** (Mettur) — a family-run transportation business operating both a four-wheeler goods auto and a three-wheeler passenger auto.

🔗 **Live Site:** [sribalajiautomettur.vercel.app](https://sribalajiautomettur.vercel.app/)

## About the Project

Instead of a traditional static business page, this website uses a **300-frame image sequence rendered on an HTML canvas**, synced to scroll position — creating a smooth, animated "journey" through the business story as the user scrolls. Built entirely from scratch for a real client: my father's transportation business.

## The Experience

As the user scrolls, the canvas animates through four story-driven scenes:

1. **Hero Scene** — Title rises like a sunrise over a yellow Sri Balaji truck near a local landmark, introducing the business.
2. **Bridge Scene** — The truck crosses the Mettur bridge, with "ON TIME" and "25 Years of Experience, Well Trusted" overlays animating in.
3. **Mecheri Scene** — A live countdown clock (6:00 AM → 9:30 AM) tracks the daily route, ending with "All Goods Handed Over."
4. **Services Scene** — Both vehicles — the goods truck and passenger auto — are showcased side by side with a direct call-to-action to contact the business.

## Technical Highlights

- **Canvas-based frame sequence animation** — 300 individually sequenced images drawn frame-by-frame based on scroll progress (not a video file)
- **Custom scroll-to-frame interpolation** using LERP (linear interpolation) for buttery-smooth motion instead of jumpy scroll-jacking
- **Separate mobile camera logic** — a custom virtual camera system recalculates crop and framing for mobile viewports, since the animation was originally composed for wide desktop screens
- **Progressive image preloading** — prioritizes the opening frames and key scenes first, then idle-loads the rest in the background so the site feels instant even with hundreds of images
- **Scroll-synced text overlays** — titles, stat counters, and call-to-action blocks fade/slide in and out precisely timed to specific animation frames
- Fully responsive, built and deployed without any backend

## Tech Stack

- HTML5 Canvas
- Vanilla JavaScript (custom frame-sequence engine, no animation libraries)
- CSS3

## Why I Built This

My father manages two vehicles — a four-wheeler goods auto and a three-wheeler passenger auto — serving the Mettur and Mecheri route. I wanted to give his business a genuinely memorable online presence instead of a generic template site, so I designed and built a custom scroll-animated experience from the ground up.

## Author

Boopathivasan — [GitHub](https://github.com/boopathi8566)
