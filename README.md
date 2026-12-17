# Muhammad Zulqarnain Abdullah — Portfolio

A lightweight editorial portfolio for a Dev & Data Engineer and Computer Science undergraduate at UET Taxila.

**Site:** https://mzaq1559.github.io/portfolio1/  
**Repository:** https://github.com/Mzaq1559/portfolio1

## Design concept

Inspired by the public behavior of [Swarm by Califa](https://github.com/califa/swarm-site): a digital composition that feels assembled as a visitor explores it. This project independently recreates that idea through staged scroll reveals, clipped typography, and composed visual diagrams. No Swarm source code, bundled assets, or visual assets are copied. The reference repository exposed no repository-level license at inspection time, so its behavior was studied rather than its code reused.

The page now uses an original, lightweight cursor-swarm choreography: seven named agents travel to visible content, draw selection frames, and trigger section reveals as the visitor scrolls. When no build task is active, the agents flock around the visitor's pointer. The portfolio remains real HTML underneath; the overlay is decorative and pointer-transparent. Reduced-motion preferences bypass the animation and reveal the content immediately.

## Features

- Responsive hero, about, selected projects, journey, education, and contact sections.
- Six repository-linked projects with README-grounded descriptions.
- Custom CSS project illustrations; no stock photography.
- Seven-agent cursor swarm with named cursors, motion trails, flocking behavior, selection frames, and scroll-triggered content reveals.
- Scroll progress, mobile navigation, section-aware navigation, and reduced-motion fallback.
- Reduced-motion support and static fallback.
- Semantic landmarks, skip link, keyboard focus styles, and accessible navigation labels.
- SEO description, Open Graph metadata, theme color, and SVG favicon.

## Technology

HTML5, CSS3, vanilla JavaScript ES modules, GitHub Pages, and GitHub Actions. The static architecture keeps the experience lightweight and avoids a framework/build dependency that would not improve this content-led page.

## Run locally

No package installation is required:

    python3 -m http.server 4173

Open http://localhost:4173.

## Deployment

The GitHub Actions workflow publishes the repository root to GitHub Pages. Enable GitHub Pages with GitHub Actions as the deployment source. The expected URL is https://mzaq1559.github.io/portfolio1/. A successful workflow run and live URL check are required before calling deployment verified.

## Content accuracy

- **MediBook AI:** agentic RAG, emergency detection before the agent, and backend-enforced propose/confirm/execute writes.
- **Maritime Sentinel AI:** rule-constrained prototype; AgentCore deployment pending; not a navigation or warning system.
- **TrafficVision AI:** YOLO + ByteTrack video-analysis prototype; speed is estimated and no labelled evaluation benchmark is documented.
- **RippleNet AI:** flood-relief coordination prototype with five advisory agents and deterministic triage; human operators retain control.
- **Makmal Poket:** collaborative phone-sensor physics lab and syllabus-tracked practice project.
- **Job Application MCP:** remote MCP workspace documented with 21 tools and OAuth 2.1; commercial-use restrictions apply.

## CV and contact

No current CV file was found in the existing public portfolio's CV directory during inspection, so a download button is intentionally omitted. The contact email is the authenticated GitHub account email returned by the connected profile.

## License

The original portfolio implementation in this repository is provided under the MIT License. This does not grant rights to third-party projects linked from the portfolio; each retains its own license and terms.
