# TATAGH — Personal Engineering Portfolio

A responsive, single-page English portfolio for Tatagh Herawan Santoso, focused on robotics, autonomous mobile robots, industrial automation, and system integration.

## Run locally

Requirements: Node.js 18 or newer. No third-party packages are required.

```bash
npm run dev
```

Open `http://localhost:4173` in your browser.

## Project structure

```text
tatagh-portfolio/
├── index.html
├── styles.css
├── script.js
├── server.mjs
├── package.json
└── assets/
    ├── portrait-tatagh.webp
    ├── portrait-tatagh.png
    ├── project-amr-generated.webp
    ├── project-floating-cage.svg
    ├── project-irrigation-flow.webp
    ├── project-industrial-flow.webp
    ├── certificates/        # 10 original certificate PDFs + thumbnails
    └── Tatagh_Herawan_Santoso_CV.pdf
```

## Interactions

- Responsive desktop and mobile navigation with active-section highlighting.
- Scroll progress, reveal transitions, and reduced-motion support.
- Electric-blue proximity spotlight and magnetic card tilt.
- Proximity-triggered electric signal glitch fragments beside the original portrait on desktop pointer devices; the portrait itself remains undistorted.
- Project case-study dialogs.
- Interactive AMR simulator with editable waypoints, obstacle placement, automatic route replanning, mission controls, and simulated telemetry (not connected to a physical robot).
- Interactive career timeline with professional, leadership, and community filters.
- AMR simulator is accessible from the main navigation.
- Recruiter View dialog (opened from the hero CTA) with a concise profile, experience, skills, selected projects, recognition, and direct contact actions.
- Certificate category filters and original PDF links.
- Generated engineering flow illustrations for Smart Irrigation and Industrial Automation.

## Contact

- Email: tataghherawan@gmail.com
- LinkedIn: https://linkedin.com/in/tataghherawan
- Phone: +62 821-6956-331
- WhatsApp: https://wa.me/628216956331

## Editing

- Update page content in `index.html`.
- Update visual design and responsive behavior in `styles.css`.
- Update interactions in `script.js`.
- Replace images and documents in `assets/` while keeping the filenames referenced in `index.html`.

Project visuals marked as generated or conceptual are illustrations, not documentary photographs of deployed equipment. Dashboard values are simulated for demonstration. The portrait interaction is an original side-mounted signal-glitch effect; it does not distort the portrait or use a third-party character or costume.
