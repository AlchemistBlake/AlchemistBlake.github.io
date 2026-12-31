<p align="center">
  <a href="https://alchemistblake.github.io/">
    <img src="assets/media/repo-banner.svg" alt="Blake Wayne Allcorn — ⁹⁶Alchemist⁷ — AI Systems Architect" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://alchemistblake.github.io/"><img src="https://img.shields.io/badge/Live_Portfolio-alchemistblake.github.io-e7c27d?style=for-the-badge&labelColor=0b0a12" alt="Live Portfolio"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/UI_Shell-MIT_License-a78bfa?style=for-the-badge&labelColor=0b0a12" alt="MIT License"></a>
  <a href="NOTICE.md"><img src="https://img.shields.io/badge/Architectures_%26_Demos-All_Rights_Reserved-38bdf8?style=for-the-badge&labelColor=0b0a12" alt="All Rights Reserved"></a>
  <img src="https://img.shields.io/badge/Stack-Zero--Build_HTML5_%7C_WebGL2_%7C_WebAudio-171427?style=for-the-badge&labelColor=0b0a12" alt="Zero-Build Stack">
</p>

# Blake Wayne Allcorn (`⁹⁶Alchemist⁷`) — Portfolio & Live Browser Demos

Production repository for **[alchemistblake.github.io](https://alchemistblake.github.io/)**: a zero-build static portfolio, systems architecture showcase, and browser-native interactive demo hub focused on **neuro-symbolic AI orchestration**, **deterministic simulation & game engines**, and **multimodal audio-visual pipelines**.

---

## Live Browser Applications & Playable Demos

| Surface | Live Endpoint | Architecture & Capabilities |
| :--- | :--- | :--- |
| **Main Portfolio** | [alchemistblake.github.io](https://alchemistblake.github.io/) | Role-filtered project matrix, architecture SVGs, technical deep-dives, services, and contact |
| **AS-CVE v4.2.4** | [/as-cve/](https://alchemistblake.github.io/as-cve/) | Allcorn Systems Coded Video Engine — WebGL2 shaders, Web Audio DSP, and 60 FPS video export |
| **96.7 Music → Omni Storyboard** | [/music/](https://alchemistblake.github.io/music/) | Browser-native audio analysis + beat-locked storyboard & prompt compiler (strict CSP, zero key storage) |
| **Aethelgard: Chronicles of Lore** | [/play/aethelgard/](https://alchemistblake.github.io/play/aethelgard/) | Single-file turn-based RPG with seeded-RNG combat, v1→v3 local saves, and WebRTC PvP duels |
| **Super Crab: Campaign** | [/play/super-crab/](https://alchemistblake.github.io/play/super-crab/) | Single-file twin-stick action campaign with WebRTC co-op, invite links, and shareable save codes |
| **The Velvet Brokerage: Deal Room v2.0.0** | [/velvet-brokerage/](https://alchemistblake.github.io/velvet-brokerage/) | Single-file services and deal-room page with embedded narration tracks, a WebGL2 worker renderer, and an AudioWorklet telemetry processor |
| **Vespera: Convergence of Alchemistia** | [/vespera/](https://alchemistblake.github.io/vespera/) | 3rd-person action RPG on a custom WebGL 2.0 engine with dual-quaternion skinning and PNG kbWa save cartridges |
| **Alchemic Master 967** | [/AlchemicMaster967-MPC-Gen1/](https://alchemistblake.github.io/AlchemicMaster967-MPC-Gen1/) | Browser audition of the 96.70 Hz 8-stage mastering chain, with Akai MPC Gen 1 (armhf) and Gen 2 (aarch64) VST 2.4 downloads |
| **The VIP Collective** | [/vip-collective/](https://alchemistblake.github.io/vip-collective/) | Client-requested single-file community workspace: channel chat, playbooks, growth rewards, collabs and a member directory |
| **Aether // Sovereign V22** | [/aether/](https://alchemistblake.github.io/aether/) | Single-file multi-provider LLM chat and 96.7 Hz neural TTS workspace with a desktop sidebar and a mobile app shell |

---

## Repository Architecture

```text
AlchemistBlake.github.io/
├── .nojekyll                   # Serves files as-is on GitHub Pages (no Jekyll processing)
├── README.md                   # This file
├── index.html                  # Primary portfolio entrypoint (JSON-LD, OG/Twitter cards, project matrix)
├── 404.html                    # Branded fallback route with instant demo & section navigation
├── manifest.webmanifest        # Mobile-installable PWA manifest
├── LICENSE                     # MIT License (scoped strictly to UI shell & generic frontend utilities)
├── NOTICE.md                   # Proprietary IP & attribution boundaries for architectures, demos & media
├── robots.txt / sitemap.xml    # Search engine crawling & canonical route index
├── as-cve/                     # AS-CVE v4.2.4: single-file HTML5 WebGL2 + Web Audio coded video engine
├── assets/
│   ├── style.css               # Obsidian-violet-gold design system (prefers-reduced-motion aware)
│   ├── visual-upgrades.css     # Natural document-flow overrides, print resume stylesheet, sub-app nav bar
│   ├── site.js / fx.js / light.js
│   ├── diagrams/               # Custom SVG system topologies (Alchemic-OS, Mono Engine, Dual-Pipeline, Singularity-ET)
│   └── media/                  # Hero loops, OG share cards, and vector repo banner
├── music/                      # 96.7 Music -> Omni Storyboard studio (Stage 1 DSP + Stage 4 assembly + validator)
├── play/
│   ├── aethelgard/             # Single-file HTML5 RPG
│   ├── as-cve/                 # Redirect page to /as-cve/ (former AS-CVE v3.0.0 path)
│   └── super-crab/             # Single-file HTML5 twin-stick co-op campaign
├── velvet-brokerage/           # The Velvet Brokerage: Deal Room v2.0.0 (single-file services page)
├── vespera/                    # Vespera: Convergence of Alchemistia (custom WebGL 2.0 action RPG, static bundle)
├── vip-collective/             # The VIP Collective (client-requested single-file community workspace)
└── aether/                     # Aether // Sovereign V22 (single-file multi-provider LLM chat and TTS workspace)
```

## Local Preview (Zero Build Step)

```bash
git clone https://github.com/AlchemistBlake/AlchemistBlake.github.io.git
cd AlchemistBlake.github.io
python3 -m http.server 8080
# Open http://localhost:8080/
```

## Licensing & Attribution

- **Static UI Shell & Layout Utilities:** Licensed under the [MIT License](LICENSE).
- **Original Architectures, Diagrams, Games (`/play/*`), Music App (`/music/`), & Media:** All Rights Reserved — see [NOTICE.md](NOTICE.md).
- **Architect:** Blake Wayne Allcorn (`⁹⁶Alchemist⁷`) — Systems Engineer & AI Researcher (`BWA_15.2003075_SOV_96.7HZ_SHA-BEWA_69912070`).
