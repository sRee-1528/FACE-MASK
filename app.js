/* ══════════════════════════════════════════════════════════════
   Face Mask Detector — Netlify Static Dashboard
   ══════════════════════════════════════════════════════════════ */

/* ── Reset & Variables ───────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
    --bg-primary:      #07070d;
    --bg-card:         rgba(255,255,255,0.035);
    --bg-card-hover:   rgba(255,255,255,0.065);
    --border:          rgba(255,255,255,0.07);
    --text-primary:    #f0f0f5;
    --text-secondary:  #7a7a8e;
    --accent-green:    #00e88f;
    --accent-green-dim:rgba(0,232,143,0.12);
    --accent-red:      #ff4d6a;
    --accent-red-dim:  rgba(255,77,106,0.12);
    --accent-blue:     #6c8cff;
    --accent-blue-dim: rgba(108,140,255,0.12);
    --accent-purple:   #a78bfa;
    --accent-amber:    #f59e0b;
    --glass-bg:        rgba(14,14,22,0.70);
    --glass-border:    rgba(255,255,255,0.08);
    --radius:          18px;
    --radius-sm:       12px;
    --radius-xs:       8px;
    --shadow:          0 8px 32px rgba(0,0,0,0.4);
    --font:            'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

html { scroll-behavior: smooth; }

body {
    font-family: var(--font);
    background: var(--bg-primary);
    color: var(--text-primary);
    min-height: 100vh;
    overflow-x: hidden;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
}

/* ── Animated Background ─────────────────────────────────────── */
.mesh-bg {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background:
        radial-gradient(ellipse 80% 55% at 15% 5%,  rgba(108,140,255,0.10) 0%, transparent 65%),
        radial-gradient(ellipse 55% 45% at 90% 85%, rgba(167,139,250,0.08) 0%, transparent 65%),
        radial-gradient(ellipse 45% 35% at 55% 45%, rgba(0,232,143,0.05)  0%, transparent 60%);
}

.mesh-bg::before {
    content: '';
    position: absolute; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1' cy='1' r='0.5' fill='rgba(255,255,255,0.03)'/%3E%3C/svg%3E");
    opacity: 0.6;
}

.orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
    z-index: 0;
    animation: orbFloat 20s ease-in-out infinite alternate;
}
.orb-1 {
    width: 400px; height: 400px;
    background: rgba(108,140,255,0.08);
    top: -100px; left: -80px;
}
.orb-2 {
    width: 350px; height: 350px;
    background: rgba(167,139,250,0.06);
    bottom: -80px; right: -60px;
    animation-delay: -10s;
}

@keyframes orbFloat {
    0%   { transform: translate(0, 0) scale(1); }
    100% { transform: translate(40px, 30px) scale(1.15); }
}

/* ── Layout ──────────────────────────────────────────────────── */
.wrapper {
    position: relative; z-index: 1;
    max-width: 1340px;
    margin: 0 auto;
    padding: 24px 32px 48px;
}

/* ── Header ──────────────────────────────────────────────────── */
header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;
    flex-wrap: wrap;
    gap: 16px;
}

.logo-group {
    display: flex;
    align-items: center;
    gap: 14px;
}

.logo-icon {
    width: 48px; height: 48px;
    background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    box-shadow: 0 4px 24px rgba(108,140,255,0.35);
    flex-shrink: 0;
}

.logo-text h1 {
    font-size: 1.4rem;
    font-weight: 800;
    letter-spacing: -0.4px;
    background: linear-gradient(135deg, #fff 30%, var(--accent-blue));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.logo-text span {
    font-size: 0.7rem;
    color: var(--text-secondary);
    font-weight: 400;
    letter-spacing: 0.8px;
    text-transform: uppercase;
}

.header-actions {
    display: flex; align-items: center; gap: 12px;
}

.live-badge {
    display: flex; align-items: center; gap: 8px;
    background: rgba(0,232,143,0.08);
    border: 1px solid rgba(0,232,143,0.20);
    padding: 7px 18px;
    border-radius: 50px;
    font-size: 0.74rem;
    font-weight: 600;
    color: var(--accent-green);
    letter-spacing: 0.8px;
    transition: all 0.3s;
}

.live-badge.loading {
    background: rgba(245,158,11,0.08);
    border-color: rgba(245,158,11,0.20);
    color: var(--accent-amber);
}

.live-badge.loading .live-dot { background: var(--accent-amber); box-shadow: 0 0 8px var(--accent-amber); }

.live-dot {
    width: 8px; height: 8px;
    background: var(--accent-green);
    border-radius: 50%;
    animation: pulseDot 1.6s ease-in-out infinite;
    box-shadow: 0 0 8px var(--accent-green);
}

@keyframes pulseDot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%      { opacity: 0.35; transform: scale(0.65); }
}

/* ── Loading Screen ──────────────────────────────────────────── */
.loading-screen {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
}

.loading-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius);
    padding: 48px 52px;
    text-align: center;
    backdrop-filter: blur(24px);
    box-shadow: var(--shadow);
    max-width: 480px;
    width: 100%;
}

.loading-spinner {
    width: 52px; height: 52px;
    border: 3px solid var(--border);
    border-top-color: var(--accent-blue);
    border-radius: 50%;
    margin: 0 auto 24px;
    animation: spin 0.9s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.loading-card h2 {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 8px;
}

.loading-sub {
    font-size: 0.82rem;
    color: var(--text-secondary);
    margin-bottom: 24px;
}

.loading-progress {
    width: 100%;
    height: 4px;
    background: rgba(255,255,255,0.06);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 28px;
}

.loading-bar {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple));
    border-radius: 4px;
    transition: width 0.6s ease;
}

.loading-steps {
    display: flex;
    flex-direction: column;
    gap: 10px;
    text-align: left;
}

.step {
    font-size: 0.78rem;
    color: var(--text-secondary);
    display: flex; align-items: center; gap: 10px;
    transition: color 0.3s;
}

.step.done { color: var(--accent-green); }
.step.active { color: var(--accent-blue); }
.step.done .step-icon { color: var(--accent-green); }
.step.active .step-icon { color: var(--accent-blue); animation: pulseDot 1.2s ease-in-out infinite; }

/* ── Alert Bar ───────────────────────────────────────────────── */
.alert-bar {
    display: none;
    align-items: center;
    gap: 10px;
    padding: 14px 22px;
    border-radius: var(--radius-sm);
    font-size: 0.82rem;
    font-weight: 600;
    margin-bottom: 20px;
    animation: slideIn 0.4s ease;
}

.alert-bar.warning {
    display: flex;
    background: linear-gradient(135deg, rgba(255,77,106,0.10), rgba(255,77,106,0.04));
    border: 1px solid rgba(255,77,106,0.22);
    color: var(--accent-red);
}

.alert-bar.safe {
    display: flex;
    background: linear-gradient(135deg, rgba(0,232,143,0.10), rgba(0,232,143,0.04));
    border: 1px solid rgba(0,232,143,0.22);
    color: var(--accent-green);
}

@keyframes slideIn {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
}

/* ── Dashboard Grid ──────────────────────────────────────────── */
.dashboard {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 24px;
    align-items: start;
}

/* ── Video Panel ─────────────────────────────────────────────── */
.video-panel {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius);
    overflow: hidden;
    backdrop-filter: blur(24px);
    box-shadow: var(--shadow);
}

.video-panel__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
}

.video-panel__header h2 {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--text-secondary);
    display: flex; align-items: center; gap: 10px;
}

.rec-dot {
    width: 8px; height: 8px;
    background: var(--accent-red);
    border-radius: 50%;
    display: inline-block;
    animation: pulseDot 1.2s ease-in-out infinite;
    box-shadow: 0 0 6px var(--accent-red);
}

.video-controls {
    display: flex; align-items: center; gap: 10px;
}

.fps-badge {
    font-size: 0.7rem;
    background: var(--accent-blue-dim);
    color: var(--accent-blue);
    padding: 4px 12px;
    border-radius: 6px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}

.btn-icon {
    width: 34px; height: 34px;
    border: 1px solid var(--border);
    border-radius: var(--radius-xs);
    background: var(--bg-card);
    color: var(--text-secondary);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-icon:hover {
    background: var(--bg-card-hover);
    color: var(--text-primary);
    border-color: rgba(255,255,255,0.14);
}

.video-container {
    position: relative;
    width: 100%;
    background: #000;
    aspect-ratio: 4/3;
    overflow: hidden;
}

.video-container video {
    position: absolute;
    width: 100%; height: 100%;
    object-fit: cover;
    transform: scaleX(-1);       /* mirror for natural feel */
}

.video-container canvas {
    position: absolute;
    width: 100%; height: 100%;
    top: 0; left: 0;
    pointer-events: none;
    /* NO scaleX(-1) — coordinates are flipped in JS so text stays readable */
}

.video-overlay-info {
    position: absolute;
    bottom: 14px; left: 14px;
    display: flex; gap: 8px;
    z-index: 5;
}

.overlay-chip {
    font-size: 0.68rem;
    padding: 5px 12px;
    border-radius: 8px;
    font-weight: 600;
    backdrop-filter: blur(10px);
    letter-spacing: 0.3px;
}

.overlay-chip.green {
    background: rgba(0,232,143,0.18);
    color: var(--accent-green);
    border: 1px solid rgba(0,232,143,0.28);
}

.overlay-chip.red {
    background: rgba(255,77,106,0.18);
    color: var(--accent-red);
    border: 1px solid rgba(255,77,106,0.28);
}

/* ── Side Panel ──────────────────────────────────────────────── */
.side-panel {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

/* ── Stat Cards ──────────────────────────────────────────────── */
.stat-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius);
    padding: 20px 22px;
    backdrop-filter: blur(24px);
    transition: background 0.3s, border-color 0.3s, transform 0.25s;
    position: relative;
    overflow: hidden;
}

.stat-card:hover {
    background: var(--bg-card-hover);
    border-color: rgba(255,255,255,0.12);
    transform: translateY(-2px);
}

.stat-card__glow {
    position: absolute;
    width: 110px; height: 110px;
    border-radius: 50%;
    filter: blur(50px);
    opacity: 0.12;
    top: -30px; right: -25px;
    pointer-events: none;
}

.stat-card__icon {
    width: 40px; height: 40px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 12px;
}

.stat-card__label {
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 1.2px;
    color: var(--text-secondary);
    margin-bottom: 6px;
    font-weight: 500;
}

.stat-card__value {
    font-size: 2.4rem;
    font-weight: 800;
    letter-spacing: -1.5px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    transition: color 0.3s;
}

.stat-card__sub {
    font-size: 0.72rem;
    color: var(--text-secondary);
    margin-top: 4px;
}

/* card themes */
.stat-card.faces .stat-card__glow { background: var(--accent-blue); }
.stat-card.faces .stat-card__value { color: var(--accent-blue); }
.stat-card.faces .stat-card__icon { background: var(--accent-blue-dim); color: var(--accent-blue); }

.stat-card.mask .stat-card__glow { background: var(--accent-green); }
.stat-card.mask .stat-card__value { color: var(--accent-green); }
.stat-card.mask .stat-card__icon { background: var(--accent-green-dim); color: var(--accent-green); }

.stat-card.nomask .stat-card__glow { background: var(--accent-red); }
.stat-card.nomask .stat-card__value { color: var(--accent-red); }
.stat-card.nomask .stat-card__icon { background: var(--accent-red-dim); color: var(--accent-red); }

.stat-card.session .stat-card__glow { background: var(--accent-purple); }
.stat-card.session .stat-card__value { color: var(--accent-purple); font-size: 2rem; }
.stat-card.session .stat-card__icon { background: rgba(167,139,250,0.12); color: var(--accent-purple); }

/* ── Info Card ───────────────────────────────────────────────── */
.info-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius);
    padding: 20px 22px;
    backdrop-filter: blur(24px);
}

.info-card h3 {
    font-size: 0.82rem;
    font-weight: 600;
    margin-bottom: 14px;
    color: var(--text-primary);
    display: flex; align-items: center; gap: 10px;
}

.info-card h3 svg { color: var(--accent-purple); flex-shrink: 0; }

.info-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 7px 0;
    border-bottom: 1px solid var(--border);
    font-size: 0.76rem;
}

.info-row:last-child { border-bottom: none; }
.info-row .label { color: var(--text-secondary); }
.info-row .value { color: var(--text-primary); font-weight: 500; }

/* How it works */
.how-steps {
    display: flex; flex-direction: column; gap: 10px;
    margin-bottom: 14px;
}

.how-step {
    display: flex; align-items: center; gap: 12px;
    font-size: 0.76rem;
    color: var(--text-secondary);
}

.how-num {
    width: 24px; height: 24px;
    border-radius: 50%;
    background: var(--accent-blue-dim);
    color: var(--accent-blue);
    display: flex; align-items: center; justify-content: center;
    font-weight: 700;
    font-size: 0.68rem;
    flex-shrink: 0;
}

.privacy-note {
    font-size: 0.70rem;
    color: var(--accent-green);
    background: var(--accent-green-dim);
    padding: 10px 14px;
    border-radius: var(--radius-xs);
    border: 1px solid rgba(0,232,143,0.15);
    line-height: 1.5;
}

/* ── Footer ──────────────────────────────────────────────────── */
footer {
    text-align: center;
    margin-top: 44px;
    padding-top: 22px;
    border-top: 1px solid var(--border);
}

footer p {
    font-size: 0.74rem;
    color: var(--text-secondary);
}

footer .heart { color: var(--accent-red); }

.footer-sub {
    margin-top: 4px;
    font-size: 0.66rem !important;
    opacity: 0.6;
}

/* ── Responsive ──────────────────────────────────────────────── */
@media (max-width: 960px) {
    .wrapper { padding: 16px 16px 40px; }
    .dashboard { grid-template-columns: 1fr; }
    .side-panel {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    }
    .info-card, .info-card.how-it-works {
        grid-column: 1 / -1;
    }
    .stat-card__value { font-size: 2rem; }
}

@media (max-width: 500px) {
    .logo-text h1 { font-size: 1.1rem; }
    .side-panel { grid-template-columns: 1fr 1fr; }
    .video-container { aspect-ratio: 3/4; }
}

/* ── Scrollbar ───────────────────────────────────────────────── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 3px; }
