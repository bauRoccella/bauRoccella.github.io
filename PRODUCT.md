# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static site). Deploy target not fixed yet; any static host (Vercel, Netlify, Cloudflare Pages) on the user's own domain, which is still to be bought.

## Users

- **Recruiters and hiring managers (primary):** people evaluating whether to hire Bautista. They arrive from LinkedIn, a CV link, or a search, skim fast, and need to see technical judgement, real shipped work, and trajectory within seconds, then reach LinkedIn, GitHub, the CV, or email.
- Secondary, unprioritized: Huawei pre-sales clients and the academic/technical community around AMPR and CoNaIISI.

## Product Purpose

A personal site that works as Bautista Roccella Elizalde's letter of introduction. It shows formal work at Huawei, development work, research (AMPR), dataset creation, and his taste for automation and hardware (Raspberry Pi, ESP32). Success: a recruiter leaves convinced and clicks through to LinkedIn, GitHub, the CV, or email.

## Positioning

A 24-year-old final-year Informatics Engineering student (UADE, graduating Dec 2026) who already works as a pre-sales engineer at Huawei, co-authored peer-accepted research, built a real 10 Hz household energy dataset on his own hardware, and automates whatever repeats. Developer who can also talk to clients and quote solutions.

## Operating Context

Visitors read on desktop (from LinkedIn, a CV PDF, an email) and on phones. The site must work in Spanish and English with a language toggle.

## Capabilities and Constraints

- Bilingual ES / EN. Spanish is rioplatense (voseo).
- Links required: LinkedIn https://linkedin.com/in/bautistaroccella/ and GitHub https://github.com/bauRoccella. Email roccella.elizalde@gmail.com.
- Phone number from the CV is not published unless the user asks.
- Competitive confidentiality (user decision, 2026-11-11): never publish how long the AMPR data collection ran, and never explain how the data is collected on the Raspberry Pi or ESP32 (collector design, protocols, polling rate, storage pipeline). The hardware section is titled "Automatizaciones" / "Automations".
- Gym line links the word "juntos" / "together" to the user's Hevy profile: https://hevy.com/user/bauro
- Personal side (gym, soulslike games, lead singer of his band) appears as one brief section near the end; work leads.
- Open: band name and links, photos of Bautista, which repos are public, downloadable CV PDF (CV PDFs exist in ~/Desktop/CV).

## Evidence on Hand

From ~/Desktop/CV (CV ES/EN v2) and ~/Desktop/Desarrollo:

- **Huawei Argentina, SSD (Sales Solution Design), Pre-Sales Engineer, Aug 2026 to present:** technical liaison with corporate clients, gathering requirements and designing solutions for long-term telecom infrastructure service renewals; Python automation of data processing and internal reports, formally adopted and maintained by the team; technical docs and wikis for the pre-sales team.
- **Huawei Argentina, Wireless Engineering intern, Sep 2025 to Jul 2026:** configured and optimized 4G/5G sites, RAN parameter analysis in production; Python automation removing ~3 h/day of manual work; lightweight GUIs so non-technical staff run operational tools; both formalized and maintained.
- **UADE, Teaching assistant, Mar to Sep 2025:** 50+ students, abstract data types and REST API design.
- **Freelance backend developer, Oct 2024 to Apr 2025:** REST APIs with Java 21 and Spring Boot, full cycle.
- **Education:** UADE Informatics Engineering, final year, est. Dec 2026; intermediate title Técnico en Informática (Dec 2024). Ward School, 2014 to 2019. English C1 (Cambridge CAE).
- **Skills:** Python, Java 21, Spring Boot, JavaScript, React, HTML/CSS, PostgreSQL, Docker, Git, Linux/Bash, microservices, design patterns, algorithms.
- **AMPR (research, final project with Manuel Pereiro):** non-intrusive load monitoring (NILM) for Argentine homes; estimates per-appliance consumption from a single panel meter and shows kWh and pesos in an app with Telegram alerts. Paper "AMPR: Aplicación basada en machine learning para la desagregación no intrusiva del consumo eléctrico en hogares argentinos" accepted at CoNaIISI 2026 (14th edition, 12 to 13 Nov 2026, UTN FRRe, Resistencia). Pilot results on unseen data: F1 boiler 0.991, fridge 0.977, microwave 0.882, washing machine 0.868; energy error < 7 %. Do not publish model architecture or training data volume. Assets: UADE_PFI_Template/figures (architecture diagrams, Raspberry Pi collector photo, panel photo, Telegram chat), CONAIISI poster PDF/PPTX, AMPR landing page, AMPR mobile app (Expo, github.com/bauRoccella/ampr-front).
- **AMPR dataset:** 49 days, 10 Hz, one Argentine household, 42,252,450 rows, Shelly Pro EM-50 aggregate plus four 1PM Mini sub-meters (fridge, heating pump, washing machine, microwave), parquet, documented guide.
- **Raspberry Pi:** HTTP collector polling Shellys at 10 Hz into InfluxDB with Grafana, systemd services, remote access via Tailscale; earlier MQTT design kept for reference; jobwatch, a job-posting monitor that runs every 2 h and emails matches.
- **ESP32-S3 desk gadget:** 240x320 touch display running procedurally rendered scenes (koi pond, flower field, touge downhill racing game with jet-style HUD) and a scene switcher; full-frame software rendering at ~20 fps.
- **Other projects:** Octavia (C++20/JUCE low-latency spatial audio jam room, HRTF, Opus, adaptive jitter buffer, 18 tests), Truman (SwiftUI daily vlog stitcher), playus (pixel-watching reaction auto-clicker).
- No testimonials, client names, or Huawei-internal material exist; do not invent any.

## Product Principles

- Prove, don't claim: show real numbers, hardware, and artifacts.
- A recruiter must grasp who he is and how to contact him within one viewport.
- Work first, personality second, but the personality is real and stays.
- Both languages are first-class.
