<p align="center"><img src="assets/banner.svg" alt="Inner Form — mind-body coaching" width="100%"></p>

# Inner Form — Mind–Body Coaching Site

**Live:** [inner-form.navonsimon.com](https://inner-form.navonsimon.com) · Hebrew RTL

A calm, editorial one-pager for a personal coach who treats body and mind as one system — strength work, breath, and honest conversation in the same hour. The design language (soft sage palette, generous whitespace, unhurried motion) mirrors the service itself.

## What it demonstrates

- **Design that matches the brand** — restrained typography-first layout; the aesthetic *is* the message, no stock-template feel.
- **Hebrew RTL craftsmanship** — native right-to-left flow, Hebrew webfonts, correct metadata.
- **Zero-framework performance** — semantic HTML/CSS/JS, no build step, instant first paint.
- **Production packaging by default** — Dockerized `serve` container on a localhost-only port, host nginx + Cloudflare Tunnel edge, same repeatable pattern as every project on this server.

## Architecture

```mermaid
flowchart LR
    U[Visitor] -->|HTTPS| CF[Cloudflare Tunnel] --> N[Host nginx] --> F[frontend · Node serve :8016]
```

## Run it

```bash
docker compose up -d --build   # serves on 127.0.0.1:8016
```

---

Built by **Simon Navon** — [consulting.navonsimon.com](https://consulting.navonsimon.com)
