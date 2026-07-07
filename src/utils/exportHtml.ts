import { Word } from '../types';

export function downloadStandaloneHtml(words: Word[]) {
  // We embed the words directly into the Javascript block of the template.
  const wordsJson = JSON.stringify(words, null, 2);

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>MMA A2 - Mechanic Maintenance of Aircraft</title>
  <style>
    :root {
      --faa-blue: #003366;
      --faa-dark: #001a33;
      --faa-light: #e6f0ff;
      --accent-orange: #e87722;
      --accent-gold: #c9a227;
      --alert-red: #c41e3a;
      --alert-red-soft: #fef2f2;
      --alert-red-dark: #991b1b;
      --alert-red-border: #dc2626;
      --success-green: #2d6a4f;
      --success-green-soft: #f0fdf4;
      --panel-bg: #f8fafc;
      --panel-bg-alt: #f1f5f9;
      --border: #cbd5e1;
      --border-light: rgba(255,255,255,0.1);
      --text-primary: #1e293b;
      --text-secondary: #64748b;
      --shadow: 0 4px 12px rgba(0,51,102,0.15);
      --shadow-lg: 0 6px 20px rgba(0,51,102,0.2);
      --shadow-orange: 0 4px 15px rgba(232,119,34,0.4);
      --glow-gold: 0 0 20px rgba(201,162,39,0.5);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Roboto, -apple-system, BlinkMacSystemFont, sans-serif;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      background-color: var(--panel-bg-alt);
      color: var(--text-primary);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      padding-bottom: 24px;
    }

    /* Fixed Header styling */
    header {
      background: var(--faa-dark);
      padding: 16px;
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: var(--shadow);
    }

    .header-content {
      max-width: 700px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 12px;
      position: relative;
    }

    .airplane-badge {
      width: 44px;
      height: 44px;
      background: var(--accent-orange);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: white;
      box-shadow: var(--shadow-orange);
    }

    .header-titles {
      flex: 1;
    }

    .header-titles h1 {
      font-size: 1.8rem;
      font-weight: 900;
      letter-spacing: 4px;
      color: white;
      line-height: 1.1;
    }

    .header-titles p {
      font-size: 0.75rem;
      font-weight: 800;
      letter-spacing: 1px;
      color: var(--accent-orange);
      text-transform: uppercase;
    }

    .header-line {
      height: 3px;
      width: 100%;
      background: linear-gradient(90deg, var(--accent-orange), var(--accent-gold), transparent);
      margin-top: 10px;
    }

    /* App Container */
    .container {
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
      padding: 16px;
      flex: 1;
    }

    /* Animations */
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-8px); }
      75% { transform: translateX(8px); }
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    @keyframes glow {
      0%, 100% { text-shadow: 0 0 10px rgba(201,162,39,0.5); }
      50% { text-shadow: 0 0 25px rgba(201,162,39,0.8), 0 0 40px rgba(201,162,39,0.4); }
    }

    @keyframes shine {
      0% { filter: brightness(1); }
      50% { filter: brightness(1.2); }
      100% { filter: brightness(1); }
    }

    /* Screen setup */
    .screen {
      display: none;
      animation: fadeIn 0.35s ease-out forwards;
    }

    .screen.active {
      display: block;
    }

    /* Accordions */
    .accordion-item {
      background: white;
      border: 1px solid var(--border);
      border-radius: 12px;
      margin-bottom: 8px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    .accordion-trigger {
      width: 100%;
      padding: 14px 16px;
      background: white;
      border: none;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 700;
      color: var(--faa-blue);
      cursor: pointer;
      font-size: 0.95rem;
    }

    .accordion-trigger:hover {
      background: var(--panel-bg);
    }

    .accordion-content {
      padding: 16px;
      background: var(--panel-bg);
      border-top: 1px solid var(--border);
      display: none;
    }

    .accordion-content.open {
      display: block;
    }

    /* Rules listing */
    .rules-list li {
      list-style: none;
      font-size: 0.85rem;
      margin-bottom: 8px;
      color: var(--text-primary);
      padding-left: 20px;
      position: relative;
    }

    .rules-list li::before {
      content: "✓";
      color: var(--accent-orange);
      font-weight: bold;
      position: absolute;
      left: 0;
    }

    /* Progress bar */
    .progress-wrapper {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .progress-bar-container {
      flex: 1;
      height: 12px;
      background: #cbd5e1;
      border-radius: 6px;
      overflow: hidden;
    }

    .progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--accent-orange), var(--accent-gold));
      width: 0%;
      transition: width 0.4s ease;
    }

    .progress-text {
      font-size: 0.9rem;
      font-weight: 800;
      color: var(--faa-blue);
      white-space: nowrap;
    }

    /* Badge SRS review */
    .srs-badge {
      background: #fff3e0;
      border: 1px solid var(--accent-orange);
      color: var(--faa-blue);
      padding: 12px;
      border-radius: 12px;
      text-align: center;
      font-weight: 700;
      margin-bottom: 16px;
      cursor: pointer;
      box-shadow: 0 2px 4px rgba(232,119,34,0.15);
      animation: pulse 2s infinite ease-in-out;
    }

    /* Plays Grid layout */
    .plays-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    @media (min-width: 480px) {
      .plays-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    /* Play item standard card style */
    .play-card {
      background: linear-gradient(135deg, var(--faa-blue), var(--faa-dark));
      border: 2px solid var(--accent-orange);
      border-radius: 16px;
      padding: 20px;
      color: white;
      cursor: pointer;
      position: relative;
      transition: transform 0.2s, box-shadow 0.2s;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 140px;
    }

    .play-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
    }

    .play-card:active {
      transform: scale(0.98);
    }

    .play-num {
      font-size: 0.8rem;
      font-weight: 800;
      color: var(--accent-orange);
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .play-title {
      font-size: 1.1rem;
      font-weight: 800;
      margin: 4px 0;
      line-height: 1.2;
    }

    .play-desc {
      font-size: 0.75rem;
      color: var(--faa-light);
      opacity: 0.9;
    }

    .play-icon {
      font-size: 1.8rem;
      align-self: flex-end;
      margin-top: 8px;
    }

    /* Submenu styling */
    .submenu-title {
      font-size: 1.4rem;
      font-weight: 800;
      color: var(--faa-blue);
      text-align: center;
      margin-bottom: 4px;
    }

    .submenu-desc {
      font-size: 0.9rem;
      color: var(--text-secondary);
      text-align: center;
      margin-bottom: 24px;
    }

    .action-button-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-width: 400px;
      width: 90%;
      margin: 0 auto;
    }

    .action-btn {
      width: 100%;
      padding: 16px;
      border: none;
      border-radius: 12px;
      font-weight: 800;
      font-size: 1rem;
      cursor: pointer;
      text-transform: uppercase;
      color: white;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      transition: opacity 0.2s;
    }

    .action-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-game { background: var(--accent-orange); }
    .btn-hard { background: var(--faa-blue); }
    .btn-errors { background: var(--alert-red); }
    .btn-test { background: var(--success-green); }

    /* Nav bar underneath title */
    .nav-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .btn-nav {
      padding: 8px 12px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 0.85rem;
      background: white;
      border: 1px solid var(--border);
      color: var(--faa-blue);
      cursor: pointer;
    }

    /* Card standard inside games */
    .game-card {
      background: white;
      border: 2px solid var(--accent-orange);
      border-radius: 16px;
      padding: 24px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 16px;
      position: relative;
    }

    .game-word {
      font-size: 2.22rem;
      font-weight: 900;
      color: var(--faa-blue);
      text-align: center;
      letter-spacing: 0.6px;
    }

    .game-trans {
      font-size: 1.15rem;
      color: var(--text-secondary);
      text-align: center;
      margin: 4px 0 16px 0;
    }

    .game-separator {
      height: 1px;
      background: var(--border);
      margin: 16px 0;
    }

    .game-context {
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--text-primary);
      text-align: center;
      font-style: italic;
      line-height: 1.4;
    }

    .game-context-es {
      font-size: 0.85rem;
      color: var(--text-secondary);
      text-align: center;
      margin-top: 4px;
      line-height: 1.4;
    }

    .game-actions-row {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin-top: 20px;
    }

    .btn-action-circle {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid var(--border);
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      cursor: pointer;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    .btn-action-circle.active-hard {
      background: #fef3c7;
      border-color: var(--accent-gold);
    }

    .btn-primary-action {
      background: var(--accent-orange);
      border-radius: 12px;
      padding: 14px 28px;
      font-weight: 800;
      color: white;
      border: none;
      text-transform: uppercase;
      font-size: 1rem;
      cursor: pointer;
      box-shadow: var(--shadow-orange);
      display: block;
      margin: 24px auto 0 auto;
    }

    /* Input area write word */
    .input-write-label {
      font-size: 0.8rem;
      font-weight: 800;
      color: var(--text-secondary);
      text-transform: uppercase;
      margin-bottom: 8px;
      display: block;
      text-align: center;
    }

    .input-field {
      width: 100%;
      padding: 16px;
      font-size: 16px;
      font-weight: 800;
      text-align: center;
      text-transform: uppercase;
      border: 3px solid var(--border);
      border-radius: 12px;
      outline: none;
    }

    .input-field:focus {
      border-color: var(--accent-orange);
    }

    .input-feedback {
      text-align: center;
      font-weight: 800;
      font-size: 1.1rem;
      margin-top: 8px;
      height: 24px;
    }

    .feedback-correct { color: var(--success-green); }
    .feedback-incorrect { color: var(--alert-red); }

    /* Technical Discrepancy (Penalty screen) */
    .error-card {
      background-color: var(--alert-red-soft);
      border: 2px solid var(--alert-red-border);
      padding: 24px;
      border-radius: 16px;
      box-shadow: var(--shadow-lg);
    }

    .discrepancy-title {
      font-size: 1.2rem;
      font-weight: 900;
      color: var(--alert-red-dark);
      text-transform: uppercase;
      text-align: center;
      margin-bottom: 12px;
    }

    .discrepancy-text {
      font-size: 0.85rem;
      line-height: 1.4;
      text-align: justify;
      color: #7f1d1d;
      margin-bottom: 16px;
      background: white;
      padding: 12px;
      border-radius: 8px;
      border-left: 4px solid var(--alert-red);
    }

    .pista-visual {
      text-align: center;
      font-family: monospace;
      font-size: 1.6rem;
      font-weight: bold;
      letter-spacing: 3px;
      margin: 16px 0;
      color: var(--accent-orange);
    }

    /* Complete screen results */
    .complete-icon {
      font-size: 5rem;
      text-align: center;
      margin: 24px 0 12px 0;
    }

    .complete-icon.anim-glow { animation: glow 2s infinite ease-in-out; }
    .complete-icon.anim-shine { animation: shine 1.5s infinite ease-in-out; }
    .complete-icon.anim-shake-pulse { animation: pulse 2.5s infinite, shake 1s infinite alternate; }

    .complete-grade {
      font-size: 2rem;
      font-weight: 900;
      text-align: center;
      margin-bottom: 4px;
    }

    .complete-title {
      font-weight: 900;
      text-align: center;
      font-size: 1.4rem;
      margin-bottom: 16px;
    }

    .complete-message {
      font-size: 0.9rem;
      line-height: 1.5;
      text-align: justify;
      background: white;
      padding: 16px;
      border-radius: 12px;
      border: 1px solid var(--border);
      margin-bottom: 24px;
    }

    .complete-stats-box {
      background: var(--faa-light);
      border-radius: 12px;
      padding: 14px;
      margin-bottom: 24px;
    }

    .complete-stat-line {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid rgba(0,0,0,0.05);
      padding: 6px 0;
      font-size: 0.85rem;
    }

    .complete-stat-line:last-child {
      border: none;
    }

    .complete-stat-label {
      font-weight: 700;
      color: var(--faa-blue);
    }

    .complete-stat-val {
      font-weight: bold;
    }

    /* Modal dialog overrides */
    .modal-overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.5);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 16px;
    }

    .modal-content {
      background: white;
      border-radius: 16px;
      width: 100%;
      max-width: 440px;
      padding: 24px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      position: relative;
    }

    .modal-title {
      font-size: 1.2rem;
      font-weight: 800;
      color: var(--faa-blue);
      margin-bottom: 12px;
    }

    .btn-modal-close {
      position: absolute;
      top: 16px; right: 16px;
      background: none; border: none;
      font-size: 1.5rem; cursor: pointer;
    }

    /* Sub-menu selector in Level selection of PLAY 8 */
    .level-selector-box {
      margin-bottom: 16px;
      text-align: center;
    }

    .level-select {
      width: 100%;
      padding: 12px;
      font-size: 1rem;
      font-weight: 700;
      color: var(--faa-blue);
      border: 2px solid var(--accent-orange);
      border-radius: 8px;
      background: white;
    }

    /* Dictionary helper style */
    .dct-options-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
      margin-top: 16px;
    }

    .dct-option-btn {
      width: 100%;
      padding: 14px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      background: white;
      text-transform: uppercase;
      text-align: left;
    }

    .dct-option-btn.selected-correct {
      background: var(--success-green-soft);
      border-color: var(--success-green);
      color: var(--success-green);
    }

    .dct-option-btn.selected-incorrect {
      background: var(--alert-red-soft);
      border-color: var(--alert-red);
      color: var(--alert-red);
    }
  </style>
</head>
<body>

  <!-- FIXED APP HEADER -->
  <header>
    <div class="header-content">
      <div class="airplane-badge">✈️</div>
      <div class="header-titles">
        <h1 id="headerMainTitle">MMA</h1>
        <p>MECHANIC MAINTENANCE OF AIRCRAFT</p>
      </div>
    </div>
    <div class="header-line"></div>
  </header>

  <!-- APP CONTAINER -->
  <div class="container">

    <!-- PANTALLA 1: HOME -->
    <div id="screenHome" class="screen active">
      
      <!-- Accordion Option 1: RULES -->
      <div class="accordion-item">
        <button class="accordion-trigger" onclick="toggleAccordion('accRules')">
          <span>📋 RULES</span> <span>▾</span>
        </button>
        <div id="accRules" class="accordion-content">
          <ul class="rules-list">
            <li>Each PLAY is a new learning path.</li>
            <li>Do not be afraid to fail, be afraid of not advancing.</li>
            <li>For an aircraft to fly, it must first take off. This is your TAKEOFF.</li>
            <li>A mechanic never gives up, never retreats, never surrenders.</li>
          </ul>
        </div>
      </div>

      <!-- Accordion Option 2: AVANCE -->
      <div class="accordion-item">
        <button class="accordion-trigger" onclick="toggleAccordion('accAvance')">
          <span>📊 PROGRESS</span> <span>▾</span>
        </button>
        <div id="accAvance" class="accordion-content">
          <div class="progress-wrapper">
            <div class="progress-bar-container">
              <div id="homeProgressBar" class="progress-bar-fill"></div>
            </div>
            <span id="homeProgressText" class="progress-text">0/180 WORDS MASTERED</span>
          </div>
        </div>
      </div>

      <!-- Accordion Option 3: TMA/SETTINGS -->
      <div class="accordion-item">
        <button class="accordion-trigger" onclick="toggleAccordion('accTMA')">
          <span>⚙️ STATS & REINICIO</span> <span>▾</span>
        </button>
        <div id="accTMA" class="accordion-content">
          <div style="font-size: 0.85rem; margin-bottom: 12px; line-height: 1.4;">
            <div>🔥 <strong>CURRENT STREAK:</strong> <span id="statCurrStreak">0</span> DAYS</div>
            <div>📊 <strong>BEST STREAK:</strong> <span id="statBestStreak">0</span> DAYS</div>
            <div style="margin-top: 8px;">
              <strong>SESSIONS HISTORY:</strong><br>
              🏆 <strong>AVIADOR (100%):</strong> <span id="statAviador">-</span><br>
              🥇 <strong>COPA (90%):</strong> <span id="statCopa">-</span><br>
              🥈 <strong>MEDALLA (80%):</strong> <span id="statMedalla">-</span><br>
              ✈️🔴 <strong>PELIGRO (&lt;70%):</strong> <span id="statPeligro">-</span>
            </div>
            <div style="margin-top: 12px; color: var(--text-secondary); font-style: italic;">
              "Do not be afraid to fail. Be afraid of not moving forward. For an aircraft to fly, it must first take off. And this is your TAKEOFF."
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            <button class="btn-nav" onclick="triggerProgressReset()" style="color: var(--alert-red); border-color: var(--alert-red);">RESET ALL PROGRESS</button>
            <button class="btn-nav" onclick="exportDataJson()">EXPORT PROGRESS (JSON)</button>
            <label class="btn-nav" style="text-align: center; cursor: pointer; display: block; border-style: dashed;">
              IMPORT PROGRESS
              <input type="file" id="importFile" onchange="importDataJson(event)" style="display: none;">
            </label>
          </div>
        </div>
      </div>

      <!-- Spaced Repetition SRS Badge (Review words) -->
      <div id="srsReviewBadge" class="srs-badge" style="display: none;" onclick="startSrsReviewMode()">
        📌 <span id="srsCount">0</span> WORDS TO REVIEW TODAY
      </div>

      <!-- Play Cards Grid (9 Plays) -->
      <div class="plays-grid" style="margin-top: 16px;">
        <div class="play-card" onclick="openPlaySubmenu('play1')">
          <div>
            <span class="play-num">PLAY 1</span>
            <div class="play-title">FLASH-CARDS</div>
            <div class="play-desc">The Micro Session. Learn 4 words random.</div>
          </div>
          <span class="play-icon">📝</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play2')">
          <div>
            <span class="play-num">PLAY 2</span>
            <div class="play-title">AUDIO TTS</div>
            <div class="play-desc">Listen & Learn setup. Voice assists showing.</div>
          </div>
          <span class="play-icon">🔊</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play3')">
          <div>
            <span class="play-num">PLAY 3</span>
            <div class="play-title">FULL AUDIO CONTEXT</div>
            <div class="play-desc">Sentence full speech. Slow down rate controls.</div>
          </div>
          <span class="play-icon">⏩</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play4')">
          <div>
            <span class="play-num">PLAY 4</span>
            <div class="play-title">AUDIO DICTATION</div>
            <div class="play-desc">Listen first, visual hidden. Transcribe input text.</div>
          </div>
          <span class="play-icon">🎙️</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play5')">
          <div>
            <span class="play-num">PLAY 5</span>
            <div class="play-title">SMART REVIEW (SRS)</div>
            <div class="play-desc">Dynamic interval recall calculations.</div>
          </div>
          <span class="play-icon">📌</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play6')">
          <div>
            <span class="play-num">PLAY 6</span>
            <div class="play-title">MIXED PRACTICE</div>
            <div class="play-desc font-mono">Errors weighted selection ratios.</div>
          </div>
          <span class="play-icon">⚙️</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play7')">
          <div>
            <span class="play-num">PLAY 7</span>
            <div class="play-title">HANGAR SCENARIOS</div>
            <div class="play-desc">Verify real maintenance situations correctly.</div>
          </div>
          <span class="play-icon">⚓</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play8')">
          <div>
            <span class="play-num">PLAY 8</span>
            <div class="play-title">CAREER LEVELS</div>
            <div class="play-desc">Unlock ranking brackets: Assistant to Chief.</div>
          </div>
          <span class="play-icon">🏆</span>
        </div>

        <div class="play-card" onclick="openPlaySubmenu('play9')">
          <div>
            <span class="play-num">PLAY 9</span>
            <div class="play-title">DAILY WORKOUT</div>
            <div class="play-desc">Multiple choice filling close technical words.</div>
          </div>
          <span class="play-icon">💪</span>
        </div>
      </div>
    </div>


    <!-- PANTALLA 2: PLAY SUBMENU -->
    <div id="screenSubmenu" class="screen">
      <div class="nav-bar">
        <button class="btn-nav" onclick="showPlayRulesModal()">📋 PLAY RULES</button>
        <button class="btn-nav" onclick="goBack()">&larr; BACK</button>
      </div>

      <div class="submenu-title" id="submenuPlayTitle">PLAY 1 - FLASH CARDS</div>
      <div class="submenu-desc" id="submenuPlayDesc">Short vocabulary check with prompt inputs.</div>

      <!-- Level Selector box for Play 8 only -->
      <div id="levelSelectorWrapper" class="level-selector-box" style="display: none;">
        <label style="font-size: 0.8rem; font-weight: 800; color: var(--text-secondary); display: block; margin-bottom: 4px;">CHOOSE RANK BRACKET:</label>
        <select id="levelSelectNode" class="level-select" onchange="onLevelSelectChange()">
          <option value="1">AYUDANTE (Words 1-18)</option>
          <option value="2">ASISTENTE (Words 1-36)</option>
          <option value="3">TÉCNICO (Words 1-72)</option>
          <option value="4">CONTROL DE CALIDAD (Words 1-142) [BLOCKED]</option>
          <option value="5">JEFE DE MANTENIMIENTO (Words 1-180) [BLOCKED]</option>
        </select>
      </div>

      <div class="action-button-list">
        <button id="btnSubGame" class="action-btn btn-game" onclick="launchGame('game')">GAME X</button>
        <button id="btnSubHard" class="action-btn btn-hard" onclick="launchGame('hard')">HARD WORDS</button>
        <button id="btnSubErrors" class="action-btn btn-errors" onclick="launchGame('errors')">ERRORS RECALL</button>
        <button id="btnSubTest" class="action-btn btn-test" onclick="launchGame('test')">EXAM / TEST</button>
      </div>
    </div>


    <!-- PANTALLA 3, 4, 5: ACTIVE SESSION SCENARIO & PENALTY -->
    <div id="screenGame" class="screen">
      <div class="nav-bar">
        <button class="btn-nav" onclick="showPlayRulesModal()">📋 RULES</button>
        <div style="text-align: center; font-weight: 800; color: var(--faa-blue); flex: 1;">
          <span id="gameProgressNumbers">1/4</span>
          <div class="progress-bar-container" style="height: 6px; width: 60%; margin: 4px auto 0 auto;">
            <div id="gameProgressBarFill" class="progress-bar-fill"></div>
          </div>
        </div>
        <div style="display: flex; gap: 4px;">
          <button class="btn-nav" onclick="pauseSession()">⏸️ PAUSE</button>
          <button class="btn-nav" onclick="goBack()">BACK</button>
        </div>
      </div>

      <!-- MAIN WRAPPER SLIDERS -->
      <div id="activeSessionContainer">
        <!-- Will be filled dynamically by renderActiveWord() -->
      </div>
    </div>


    <!-- PANTALLA 6: RESULTS SCREEN -->
    <div id="screenComplete" class="screen">
      <div id="completeIcon" class="complete-icon">🏆</div>
      <div id="completeGrade" class="complete-grade">100%</div>
      <div id="completeTitle" class="complete-title">AVIADOR</div>
      
      <div id="completeMessage" class="complete-message">
        WELCOME TO VICTORY...
      </div>

      <div class="complete-stats-box">
        <div class="complete-stat-line">
          <span class="complete-stat-label">SESSION REVIEWS:</span>
          <span id="statCompTotal" class="complete-stat-val">4 Words</span>
        </div>
        <div class="complete-stat-line">
          <span class="complete-stat-label">DISCREPANCIES TRIGGERED:</span>
          <span id="statCompErrors" class="complete-stat-val" style="color: var(--alert-red);">0 Errors</span>
        </div>
        <div class="complete-stat-line">
          <span class="complete-stat-label">FINAL SCORE RATING:</span>
          <span id="statCompGrade" class="complete-stat-val">AVIADOR GRADE</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 10px; max-width: 400px; margin: 0 auto;">
        <button class="action-btn btn-game" onclick="restartCurrentSessionQueue()">AGAIN ↻</button>
        <button class="action-btn btn-test" onclick="advanceNextWordsQueue()">NEXT SESSION &rarr;</button>
        <button class="action-btn btn-hard" onclick="goToHomeMenu()">HOME → MENU</button>
      </div>
    </div>

  </div> <!-- End container -->

  <!-- DIALOG MODAL LAYOVER -->
  <div id="modalOverlay" class="modal-overlay" onclick="closePlayRulesModal()">
    <div class="modal-content" onclick="event.stopPropagation()">
      <button class="btn-modal-close" onclick="closePlayRulesModal()">&times;</button>
      <div class="modal-title" id="mdRulesTitle">PLAY RULES</div>
      <div id="mdRulesContainer" style="font-size: 0.9rem; line-height: 1.5; color: var(--text-primary);">
        <!-- Rules text -->
      </div>
    </div>
  </div>

  <!-- EMBEDDED DATABASES AND CORE JS MODULES -->
  <script>
    // Embedded aviation vocabulary words (180 entries)
    const WORDS = ${wordsJson};

    // 10 Hangar Scenario definitions (PLAY 7)
    const HANGAR_SCENARIOS = [
      { id: 1, scenarioText: "PILOT REPORTS HYDRAULIC PRESSURE LOW ON SYSTEM B. CHOOSE INITIAL ACTION:", esScenarioText: "El piloto informa presión hidráulica baja en el Sistema B. Elija la acción inicial requerida:", correctVerb: "INSPECT", distractors: ["REPLACE", "PAINT"] },
      { id: 2, scenarioText: "APU REVOLUTION CYCLES ARE SLOW. TROUBLESHOOT THE ELECTRICAL COMPONENT UNDER POWER:", esScenarioText: "Los ciclos de revolución de arranque de la APU son lentos. Pruebe el componente bajo potencia activa:", correctVerb: "TEST", distractors: ["LUBRICATE", "DEGREASE"] },
      { id: 3, scenarioText: "THE MASTER WARNING INTRUDER LAMP FAILS TO SHOW STEADY ILLUMINATION. ESTABLISH THE LINE INTEGRITY:", esScenarioText: "La lámpara de advertencia maestra de cabina no muestra una iluminación constante. Establezca la integridad de la línea:", correctVerb: "VERIFY", distractors: ["DRAIN", "GRIND"] },
      { id: 4, scenarioText: "MAIN ASSEMBLY TIRES UNDERWENT HEAVY LANDING FORCE. EXAMINE FLANGE RIM FOR STRESSES:", esScenarioText: "Los neumáticos del conjunto sufrieron una gran fuerza de aterrizaje. Examine las capas buscando grietas:", correctVerb: "EXAMINE", distractors: ["BOND", "WELD"] },
      { id: 5, scenarioText: "COMPLYING WITH LIFE LIMIT SCHEDULE, HYDRO VALVES EXTRACTING OUT INDUCTION GEAR:", esScenarioText: "Cumpliendo con el plan de control de vida de límite, se extraen válvulas hidráulicas del tren:", correctVerb: "REMOVE", distractors: ["POSITION", "COAT"] },
      { id: 6, scenarioText: "NEW CLEAN AIR FILTER UNIT DELIVERED TO COUPLING SPOT IN REPLACEMENT OF SATURATED HOUSING:", esScenarioText: "Nueva unidad filtrante de aire se envía para colocar en reemplazo de carcasa saturada:", correctVerb: "INSTALL", distractors: ["LOOSEN", "BLEED"] },
      { id: 7, scenarioText: "ACCELEROMETER LOGGED SIGNAL DRIFTS. RESET NOMINAL FREQUENCY IN ACCORDANCE WITH MANUAL:", esScenarioText: "El acelerómetro registró variaciones. Calibre la frecuencia nominal oficial:", correctVerb: "CALIBRATE", distractors: ["PAINT", "DEFLATE"] },
      { id: 8, scenarioText: "PRIOR COMMENCING FULL ENGINE RE-RUN DRIVES, SECURE ZERO TOOLS REMAIN INSIDE ROTOR CASE:", esScenarioText: "Antes de arrancar re-corridas de motor, verifique y revise que no queden herramientas:", correctVerb: "CHECK", distractors: ["SAND", "SOLDER"] },
      { id: 9, scenarioText: "FLIGHT CHECKS MARKED SEVERE BRACKET SHEAR STRESSES. ENSURE INTEGRITY OF BOLT CLAMP COUPLING:", esScenarioText: "Ensayos en vuelo marcaron altas fuerzas de corte. Asegure el acoplamiento del pasador y abrazadera:", correctVerb: "SECURE", distractors: ["BYPASS", "DRY"] },
      { id: 10, scenarioText: "TECHNICAL CONTROL PROTOCOLS REQUIRE VOLUME DEVIATION TOLERANCES GRADING RATIOS:", esScenarioText: "Los requisitos de control de calidad exigen dimensionar tolerancias de diámetro y capacidad volumétrica:", correctVerb: "MEASURE", distractors: ["GLUE", "VENT"] }
    ];

    // Play specifications and metadata
    const PLAY_METADATA = {
      play1: { title: "PLAY 1 - FLASH-CARDS", desc: "Short micro session. Perfect for short margins. Learn 4 words.", rules: ["GAME 1 allows learning 4 words in short intervals.", "At any convenient hour of your schedule.", "HARD represents flagged difficult terms; they save into a dedicated review pool.", "ERROR recalls focus with +1 penalty logs upon mistakes."] },
      play2: { title: "PLAY 2 - AUDIO TTS", desc: "Automated phonetics guide. Hear pronunciation and write.", rules: ["Audio speak playback plays automatically on screen loading.", "Listen closely and practice correct writing patterns.", "Earn streaks safely.", "Repeat audio using the loudspeaker emblem whenever required."] },
      play3: { title: "PLAY 3 - FULL CONTEXT AUDIO", desc: "Listen to the complete tech context sentence.", rules: ["Voice reads the full upper context AMM sentence, not just word.", "Press custom speed indicator (⏩) to slow down pronunciation for a calm learning pace (0.6x speed).", "Visual indicators track the audio progress duration.", "Pause button halts Voice Speech synthesizes safely."] },
      play4: { title: "PLAY 4 - AUDIO DICTATION", desc: "The sentence is hidden. Write what you hear.", rules: ["Card sentence remains hidden under grey masks initially.", "Listen thoroughly and transcribe vocabulary into text input.", "Failing twice logs access button to reveal original text sentence (📝).", "Provides highly advanced ears technical drilling."] },
      play5: { title: "PLAY 5 - SMART REVIEW (SRS)", desc: "Priority spaced algorithm recall sessions.", rules: ["Brings dynamic review list based on recall calendar states.", "No-prior views and error-heavy words get highlighted first.", "Words reaching 10 consecutive streaks retire safely from today reviews.", "Keep indicators clear of review reviews!"] },
      play6: { title: "PLAY 6 - MIXED PRACTICE", desc: "Pondered mistake probability selections.", rules: ["Integrates weighted selectors: More previous failures = higher display rates.", "Formula: weight = (errors + 1)/(streak + 1). Check items nicely.", "Mixed topic interlacing guarantees optimal cerebral retention.", "Practice makes permanent."] },
      play7: { title: "PLAY 7 - HANGAR SCENARIOS", desc: "Interact on real-life aircraft faults checks.", rules: ["10 realistic hangar reports simulation events.", "Select the matching task verb correctly from choices.", "Accurate responses clear task stages smoothly.", "Wrong selector slides trigger WRITTEN feedback penalties."] },
      play8: { title: "PLAY 8 - CAREER LEVELS", desc: "Climb maintenance ranks. Skip mastered lines.", rules: ["Five career levels spanning 18 to 180 vocabulary units progressively.", "AYUDANTE (1-18) up to CHIEF TECHNICIAN (180).", "Success rate of 70%+ required to unlock next ranking tier.", "Mastered words skip smoothly to target issues fast."] },
      play9: { title: "PLAY 9 - DAILY WORKOUT", desc: "Fill closely related choices correctly.", rules: ["Technical sentences showing blank underscores.", "Choose correct verb from three closely matched same-topic options.", "Incorrect selections trigger WRITTEN context sentence penalty drills."] }
    };

    // Motivational phrases for penalties
    const PENALTY_MOTIVATORS = [
      "Every mistake is a repetition your brain needs. The best aviation technicians made thousands of errors in simulators before touching a real aircraft. You are in your simulator.",
      "This word resists you today. Tomorrow it will cost you less. And the day after tomorrow, almost nothing. Keep writing.",
      "Your fingers are learning a new language. Be patient with them, as you are patient with a hydraulic system that needs bleeding.",
      "The aircraft does not fly because it is light. It flies because it persists against gravity. Persist against this word.",
      "You are not slow. You are a technician learning technical English while working. That is not slowness, that is endurance."
    ];

    // State object
    let state = {
      wordStates: {},
      errorWords: [],
      stats: { aviadorSessions: [], copaSessions: [], medallaSessions: [], peligroSessions: [], totalSessions: 0 },
      streak: { current: 0, best: 0, lastDate: null },
      currentSession: null,
      screenHistory: ["screenHome"]
    };

    // Web Speech synthesis
    let synth = window.speechSynthesis;
    let selectedVoice = null;

    function initVoices() {
      if (!synth) return;
      let list = synth.getVoices();
      let enVoice = list.find(v => v.lang === 'en-US' && v.name.toUpperCase().includes('FEMALE'))
                 || list.find(v => v.lang === 'en-US')
                 || list.find(v => v.lang.startsWith('en'))
                 || list[0];
      selectedVoice = enVoice;
    }
    if (synth && synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = () => { initVoices(); };
    }
    initVoices();

    function customSpeak(text, rate = 1.0) {
      if (!synth || !selectedVoice) return;
      synth.cancel();
      let utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = selectedVoice;
      utterance.rate = rate;
      synth.speak(utterance);
    }

    // Storage Management
    const LOCAL_KEY = "mma_a2_state";

    function loadLocalStorageState() {
      try {
        const stored = localStorage.getItem(LOCAL_KEY);
        if (stored) {
          state = JSON.parse(stored);
        } else {
          // Initialize empty
          WORDS.forEach(w => {
            state.wordStates[w.en] = { lastSeen: null, errors: 0, streak: 0, mastered: false, hard: false };
          });
          saveLocalStorageState();
        }
      } catch (e) {
        console.error(e);
      }
    }

    function saveLocalStorageState() {
      try {
        localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
      } catch (e) {
        if (e.name === 'QuotaExceededError') {
          alert("Storage full! Please back up statistics.");
        }
      }
    }

    // Navigation and Routing
    function navigateTo(screenId) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(screenId).classList.add('active');
      
      if (state.screenHistory[state.screenHistory.length - 1] !== screenId) {
        state.screenHistory.push(screenId);
      }
      saveLocalStorageState();
    }

    function goBack() {
      if (state.screenHistory.length > 1) {
        state.screenHistory.pop();
        const prev = state.screenHistory[state.screenHistory.length - 1];
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(prev).classList.add('active');
        saveLocalStorageState();
      } else {
        navigateTo("screenHome");
      }
    }

    // Accordions
    function toggleAccordion(id) {
      const el = document.getElementById(id);
      const isVisible = el.classList.contains('open');
      document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('open'));
      if (!isVisible) {
        el.classList.add('open');
      }
    }

    // Setup home statistics and progress
    function updateHomeDashboard() {
      loadLocalStorageState();
      const masteredCount = Object.values(state.wordStates).filter(s => s.streak >= 10 || s.mastered).length;
      const pct = Math.min(100, Math.floor((masteredCount / 180) * 100));
      
      document.getElementById('homeProgressBar').style.width = pct + "%";
      document.getElementById('homeProgressText').innerText = masteredCount + "/180 WORDS MASTERED (" + pct + "%)";
      
      document.getElementById('statCurrStreak').innerText = state.streak.current || 0;
      document.getElementById('statBestStreak').innerText = state.streak.best || 0;

      document.getElementById('statAviador').innerText = state.stats.aviadorSessions.length ? state.stats.aviadorSessions.join(", ") : "-";
      document.getElementById('statCopa').innerText = state.stats.copaSessions.length ? state.stats.copaSessions.join(", ") : "-";
      document.getElementById('statMedalla').innerText = state.stats.medallaSessions.length ? state.stats.medallaSessions.join(", ") : "-";
      document.getElementById('statPeligro').innerText = state.stats.peligroSessions.length ? state.stats.peligroSessions.join(", ") : "-";

      // Calculate SRS badge
      const srsWords = getSrsWordsList();
      const srsBadge = document.getElementById('srsReviewBadge');
      if (srsWords.length > 0) {
        srsBadge.style.display = "block";
        document.getElementById('srsCount').innerText = srsWords.length;
      } else {
        srsBadge.style.display = "none";
      }
    }

    function getSrsWordsList() {
      const now = new Date();
      const results = [];
      WORDS.forEach(w => {
        const s = state.wordStates[w.en];
        if (!s || s.streak >= 10 || s.mastered) return;
        
        let score = 0;
        if (s.lastSeen === null) score += 100;
        else {
          const lDate = new Date(s.lastSeen);
          const days = Math.ceil(Math.abs(now - lDate) / (1000*3600*24));
          if (days >= 3) score += 30;
        }
        if (s.errors > s.streak) score += 50;
        if (s.streak < 3) score += 20;
        if (s.hard) score += 15;

        if (score > 0) results.push({ word: w, score });
      });
      return results.sort((a,b) => b.score - a.score).map(x => x.word).slice(0, 15);
    }

    function triggerProgressReset() {
      if (confirm("¿Borrar todo el avance y reiniciar estadísticas?")) {
        localStorage.removeItem(LOCAL_KEY);
        loadLocalStorageState();
        updateHomeDashboard();
        alert("Avance borrado.");
      }
    }

    function exportDataJson() {
      const str = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
      const anchor = document.createElement('a');
      anchor.setAttribute("href", str);
      anchor.setAttribute("download", "mma_a2_backup.json");
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }

    function importDataJson(e) {
      const file = e.target.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = function(evt) {
        try {
          const parsed = JSON.parse(evt.target.result);
          if (parsed.wordStates) {
            state = parsed;
            saveLocalStorageState();
            updateHomeDashboard();
            alert("Progreso importado con éxito.");
          } else {
            alert("Formato no válido.");
          }
        } catch (err) {
          alert("Error de lectura o JSON corrupto.");
        }
      };
      r.readAsText(file);
    }

    // Modal
    let activePlayId = "play1";
    function openPlaySubmenu(playId) {
      activePlayId = playId;
      const meta = PLAY_METADATA[playId];
      document.getElementById('submenuPlayTitle').innerText = meta.title;
      document.getElementById('submenuPlayDesc').innerText = meta.desc;

      // Handle Career selection
      const levelSelector = document.getElementById('levelSelectorWrapper');
      if (playId === 'play8') {
        levelSelector.style.display = "block";
        refreshLevelSelectorDropdown();
      } else {
        levelSelector.style.display = "none";
      }

      navigateTo("screenSubmenu");
    }

    function showPlayRulesModal() {
      const meta = PLAY_METADATA[activePlayId];
      document.getElementById('mdRulesTitle').innerText = meta.title + ' - RULES';
      
      var html = '<ul class="rules-list" style="padding-left: 12px;">';
      meta.rules.forEach(function(r) {
        html += '<li style="margin-bottom: 8px;">' + r + '</li>';
      });
      html += '</ul>';
      
      document.getElementById('mdRulesContainer').innerHTML = html;
      document.getElementById('modalOverlay').style.display = 'flex';
    }

    function closePlayRulesModal() {
      document.getElementById('modalOverlay').style.display = "none";
    }

    function refreshLevelSelectorDropdown() {
      const select = document.getElementById('levelSelectNode');
      const masteredCount = Object.values(state.wordStates).filter(s => s.streak >= 10 || s.mastered).length;
      
      // Determine lock logic based on user rank requirements
      select.options[0].text = "AYUDANTE (Words 1-18)";
      select.options[1].text = "ASISTENTE (Words 1-36)";
      select.options[2].text = "TÉCNICO (Words 1-72)";
      select.options[3].text = "CONTROL DE CALIDAD (Words 1-142)" + (masteredCount >= 30 ? "" : " [LOCK: Requires 30 Mastered]");
      select.options[4].text = "JEFE DE MANTENIMIENTO (Words 1-180)" + (masteredCount >= 60 ? "" : " [LOCK: Requires 60 Mastered]");
    }

    function onLevelSelectChange() {
      const select = document.getElementById('levelSelectNode');
      const val = parseInt(select.value);
      const masteredCount = Object.values(state.wordStates).filter(s => s.streak >= 10 || s.mastered).length;
      
      if (val === 4 && masteredCount < 30) {
        alert("Complete required levels first to unlock! (Needs 30 Mastered words)");
        select.value = "1";
      } else if (val === 5 && masteredCount < 60) {
        alert("Chief selection blocked! Requires at least 60 Mastered words to command.");
        select.value = "1";
      }
    }

    // GAME ENGINE
    let currentSession = null;
    function launchGame(mode) {
      let list = [];
      const playId = activePlayId;
      
      // Select appropriate words
      if (mode === 'hard') {
        list = WORDS.filter(w => state.wordStates[w.en]?.hard);
      } else if (mode === 'errors') {
        list = WORDS.filter(w => state.errorWords.includes(w.en));
      } else if (playId === 'play8') {
        const levelVal = parseInt(document.getElementById('levelSelectNode').value);
        let maxIndex = 18;
        if (levelVal === 2) maxIndex = 36;
        if (levelVal === 3) maxIndex = 72;
        if (levelVal === 4) maxIndex = 142;
        if (levelVal === 5) maxIndex = 180;
        
        list = WORDS.slice(0, maxIndex);
      } else if (playId === 'play5') {
        list = getSrsWordsList();
        if (list.length === 0) {
          alert("All caught up with SRS Reviews! Loading 9 random words.");
          list = getRandomWords(9);
        }
      } else if (playId === 'play6') {
        list = getAdaptiveWeightedWords(9);
      } else {
        const count = (playId === 'play1') ? 4 : 9;
        list = getRandomWords(count);
      }

      // Filter modes / validations
      if (mode === 'hard' && list.length === 0) {
        alert("No hay palabras marcadas.");
        return;
      }
      if (mode === 'errors' && list.length === 0) {
        alert("¡Bitácora libre de errores de escritura! Juega modos normales para registrar discrepancias.");
        return;
      }

      // Shuffle
      list = shuffleFisherYates(list);

      currentSession = {
        playId,
        mode,
        queue: list,
        index: 0,
        errors: 0,
        tempErrors: 0,
        wrongList: [],
        step: "learn" // "learn" | "write" | "penalty"
      };

      renderActiveStage();
      navigateTo("screenGame");
    }

    function startSrsReviewMode() {
      activePlayId = "play5";
      launchGame("game");
    }

    function getRandomWords(count) {
      const shuffled = shuffleFisherYates([...WORDS]);
      return shuffled.slice(0, count);
    }

    function getAdaptiveWeightedWords(count) {
      const list = [...WORDS];
      const items = list.map(w => {
        const s = state.wordStates[w.en] || { errors: 0, streak: 0 };
        const wVal = (s.errors + 1) / (s.streak + 1);
        return { w, argValue: wVal };
      });
      // Sort desc in weight, take higher, select dynamically
      items.sort((a,b) => b.argValue - a.argValue);
      const highGroup = items.slice(0, 30);
      const selected = shuffleFisherYates(highGroup).slice(0, count).map(x => x.w);
      return selected;
    }

    function shuffleFisherYates(array) {
      let copy = [...array];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    // Active screen rendering
    function renderActiveStage() {
      if (!currentSession || currentSession.queue.length === 0) return;
      const index = currentSession.index;
      const total = currentSession.queue.length;
      const word = currentSession.queue[index];

      document.getElementById('gameProgressNumbers').innerText = (index + 1) + " / " + total;
      document.getElementById('gameProgressBarFill').style.width = ((index / total) * 100) + "%";

      const container = document.getElementById('activeSessionContainer');
      container.innerHTML = "";

      // Play 7 Scenario handling
      if (activePlayId === 'play7') {
        renderHangarScenarioView(container, index);
        return;
      }

      // Play 9 Daily exercise multiple choices
      if (activePlayId === 'play9' && currentSession.step === 'learn') {
        renderDailyWorkoutMultipleChoices(container, word);
        return;
      }

      if (currentSession.step === 'learn') {
        renderLearnModeCard(container, word);
      } else if (currentSession.step === 'write') {
        renderWriteModeCard(container, word);
      } else if (currentSession.step === 'penalty') {
        renderDiscrepancyPenaltyCard(container, word);
      }
    }

    function renderLearnModeCard(parent, word) {
      const textCtx = activePlayId === 'play4' ? '🎙️ [AUDIO DICTATION MODE]' : word.ctx;
      const textCtxEs = activePlayId === 'play4' ? '[Audio only first. Listen then write.]' : word.ctxEs;

      let cardHtml = '<div class="game-card">' +
        '<div class="game-word">' + word.en + '</div>' +
        '<div class="game-trans">' + word.es + '</div>' +
        '<div class="game-separator"></div>' +
        '<div class="game-context">' + textCtx + '</div>' +
        '<div class="game-context-es">' + textCtxEs + '</div>' +
        '<div class="game-actions-row">' +
          '<button class="btn-action-circle" onclick="speakCurrentLearnWord()">🔊</button>' +
        '</div>' +
      '</div>' +
      '<button class="btn-primary-action" onclick="advanceStepToWrite()">LEARN &rarr;</button>';

      parent.innerHTML = cardHtml;

      // TTS Trigger
      if (activePlayId === 'play2') {
        customSpeak(word.en, 1.0);
      } else if (activePlayId === 'play3') {
        customSpeak(word.ctx, 1.0);
      } else if (activePlayId === 'play4') {
        customSpeak(word.en, 1.0);
      }
    }

    function speakCurrentLearnWord() {
      const word = currentSession.queue[currentSession.index];
      if (activePlayId === 'play3') {
        customSpeak(word.ctx, 1.0);
      } else {
        customSpeak(word.en, 1.0);
      }
    }

    function toggleWordHardNode(wordEn) {
      const s = state.wordStates[wordEn] || { errors: 0, streak: 0, mastered: false, hard: false };
      s.hard = !s.hard;
      state.wordStates[wordEn] = s;
      saveLocalStorageState();
      renderActiveStage();
    }

    function advanceStepToWrite() {
      currentSession.step = "write";
      renderActiveStage();
      setTimeout(function() {
        const inp = document.getElementById('writeNodeInput');
        if (inp) {
          inp.focus();
          inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }

    function renderWriteModeCard(parent, word) {
      let isDict = activePlayId === 'play4';
      let displaySent = isDict ? '🎙️ AUDIO DICTATION MODE (Write the word in English)' : word.ctx;
      let displayEs = isDict ? 'Fallas consecutivas te revelan el texto original.' : word.ctxEs;
      const isHard = state.wordStates[word.en]?.hard || false;

      // If dictation failed twice, show reveal option
      let revealBtn = '';
      if (isDict && currentSession.tempErrors >= 2) {
        revealBtn = '<button class="btn-nav" onclick="revealDictationSentence()" style="margin: 8px auto; display: block;">📝 REVEAL SENTENCE</button>';
      }

      let opacityClass = (isDict && currentSession.tempErrors < 2) ? '0.2' : '1';

      parent.innerHTML = '<div class="game-card">' +
        '<div style="font-size: 0.9rem; font-weight: 700; color: var(--text-secondary); text-align: center; margin-bottom: 12px;">WRITE THIS WORD: ' + word.es + '</div>' +
        '<div class="game-separator"></div>' +
        '<div id="dictationWrapperNode">' +
          '<div class="game-context" style="opacity: ' + opacityClass + ';">' + displaySent + '</div>' +
          '<div class="game-context-es" style="opacity: ' + opacityClass + ';">' + displayEs + '</div>' +
        '</div>' +
        revealBtn +
        '<div style="margin-top: 24px;">' +
          '<label class="input-write-label">WRITE WORD IN ENGLISH</label>' +
          '<input type="text" id="writeNodeInput" class="input-field" placeholder="WRITE HERE..." autocomplete="off">' +
          '<div id="writeFeedbackNode" class="input-write-label" style="margin-top: 10px; min-height: 20px;"></div>' +
        '</div>' +
        '<button type="button" class="btn-nav" onclick="toggleWordHardNode(\'' + word.en + '\')" style="width: 100%; margin-bottom: 16px; margin-top: 4px; font-weight: 800; font-size: 0.75rem; background: ' + (isHard ? '#e87722; color: #fff; border-color: #d0681a;' : '#fff; border: 1px solid #ccc; color: #555;') + '">💪 ' + (isHard ? 'PALABRA DIFÍCIL (MARCADA) / HARD' : 'MARCAR COMO DIFÍCIL / MARK HARD') + '</button>' +
        '<button class="btn-primary-action" onclick="verifyWrittenMatch()" style="width: 100%;">VERIFY</button>' +
      '</div>';
    }

    function revealDictationSentence() {
      const wrapper = document.getElementById('dictationWrapperNode');
      if (wrapper) {
        wrapper.querySelectorAll('div').forEach(function(div) { div.style.opacity = "1"; });
      }
    }

    function verifyWrittenMatch() {
      const input = document.getElementById('writeNodeInput');
      const val = input.value.trim().toUpperCase();
      const word = currentSession.queue[currentSession.index];
      const feedback = document.getElementById('writeFeedbackNode');

      if (!val) return;

      if (val === word.en) {
        feedback.innerText = "✓ CORRECT!";
        feedback.className = "input-write-label feedback-correct";
        input.style.borderColor = "var(--success-green)";
        input.style.backgroundColor = "var(--success-green-soft)";
        
        // Update word status
        const s = state.wordStates[word.en] || { errors: 0, streak: 0, mastered: false, hard: false };
        s.lastSeen = new Date().toISOString().split('T')[0];
        s.streak += 1;
        if (s.streak >= 10) s.mastered = true;
        state.wordStates[word.en] = s;

        // Save
        saveLocalStorageState();

        setTimeout(function() {
          advanceNextStageWord();
        }, 800);
      } else {
        feedback.innerText = "✗ INCORRECT";
        feedback.className = "input-write-label feedback-incorrect";
        input.style.borderColor = "var(--alert-red)";
        input.style.backgroundColor = "var(--alert-red-soft)";
        
        // Track stats
        currentSession.errors += 1;
        currentSession.tempErrors += 1;
        
        if (!state.errorWords.includes(word.en)) {
          state.errorWords.push(word.en);
        }

        const s = state.wordStates[word.en] || { errors: 0, streak: 0, mastered: false, hard: false };
        s.lastSeen = new Date().toISOString().split('T')[0];
        s.errors += 1;
        s.streak = 0; // reset streak
        state.wordStates[word.en] = s;
        saveLocalStorageState();

        setTimeout(function() {
          currentSession.step = "penalty";
          renderActiveStage();
        }, 1000);
      }
    }

    // DISCREPANCY PENALTY
    function renderDiscrepancyPenaltyCard(parent, word) {
      const motivator = PENALTY_MOTIVATORS[Math.floor(Math.random() * PENALTY_MOTIVATORS.length)];
      const progressCount = currentSession.tempErrors;
      let hint = "";

      if (currentSession.mode === 'test') {
        hint = "[EXAM REPEAT DRILL] Write word perfectly three consecutive times. No progressive hints visible.";
      } else {
        if (progressCount === 1) {
          hint = word.en.split('').map(function(c) { return (c === ' ' || c === '-') ? c : '_'; }).join(' ');
        } else if (progressCount === 2) {
          hint = word.en.split('').map(function(c) {
            if ("AEIOU".includes(c) || c === ' ' || c === '-') return c;
            return '_';
          }).join(' ');
        } else {
          hint = word.en.split('').join(' ');
        }
      }

      parent.innerHTML = '<div class="error-card">' +
        '<div class="discrepancy-title">⚠️ DISCREPANCY TECHNICAL</div>' +
        '<div class="discrepancy-text">' +
          '<strong>MOTIVATION FEEDBACK:</strong><br/>' +
          motivator +
        '</div>' +
        '<div class="pista-visual">' + hint + '</div>' +
        '<div style="text-align: center; margin-bottom: 12px; font-weight: bold; color: var(--alert-red-dark);">' +
          'Errors Count on Session: ' + currentSession.tempErrors +
        '</div>' +
        '<div>' +
          '<label class="input-write-label">RECOMPLY WORK WORD HERE [🔊 Auto TTS triggered]:</label>' +
          '<input type="text" id="penaltyInputVal" class="input-field" placeholder="RE-WRITE THE WORD..." autocomplete="off">' +
          '<div id="penaltyFeebbackMsg" style="text-align: center; font-weight: 800; font-size: 1rem; margin-top: 8px;"></div>' +
        '</div>' +
        '<div style="display: flex; gap: 8px; margin-top: 16px;">' +
          '<button class="btn-nav" onclick="customSpeak(\'' + word.en + '\', 1.0)" style="flex: 1;">🔊 SPEAK</button>' +
          '<button class="btn-primary-action" onclick="verifyPenaltyRedrill()" style="flex: 2; margin: 0;">GOOD</button>' +
        '</div>' +
      '</div>';

      customSpeak(word.en, 1.0);
      
      setTimeout(function() {
        const inp = document.getElementById('penaltyInputVal');
        if (inp) {
          inp.focus();
          inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }

    function verifyPenaltyRedrill() {
      const word = currentSession.queue[currentSession.index];
      const input = document.getElementById('penaltyInputVal');
      const feedback = document.getElementById('penaltyFeebbackMsg');
      const val = input.value.trim().toUpperCase();

      if (!val) return;

      if (val === word.en) {
        feedback.className = "feedback-correct";
        feedback.innerText = "✓ ACERTO COMPROMETIDO. AHORA ESCRIBE DE NUEVO.";
        
        setTimeout(function() {
          // Back to learning screen to write correctly again to guarantee muscle memory!
          currentSession.tempErrors = 0;
          currentSession.step = "write";
          renderActiveStage();
        }, 1000);
      } else {
        feedback.className = "feedback-incorrect";
        feedback.innerText = "✗ INCORRECT. CONCENTRATE AND RE-TRY.";
        currentSession.tempErrors += 1;
        
        setTimeout(function() {
          renderActiveStage();
        }, 1200);
      }
    }

    // Play 7 Scenic reports
    function renderHangarScenarioView(parent, index) {
      const scen = HANGAR_SCENARIOS[index];
      const allChoices = shuffleFisherYates([scen.correctVerb, ...scen.distractors]);

      let html = '<div class="game-card">' +
        '<div style="font-weight: 800; font-size: 1rem; color: var(--faa-blue); margin-bottom: 8px;">SCENARIO REPORT ' + scen.id + '</div>' +
        '<div class="game-context">' + scen.scenarioText + '</div>' +
        '<div class="game-context-es">' + scen.esScenarioText + '</div>' +
        '<div class="game-separator"></div>' +
        '<div class="dct-options-grid" id="scenOptionsNodeList">';

      allChoices.forEach(function(c) {
        html += '<button class="dct-option-btn" onclick="verifyScenarioChoice(this, \'' + c + '\')">' + c + '</button>';
      });

      html += '</div>' +
        '<div id="scenFeedback" class="input-write-label" style="margin-top: 16px; min-height: 20px;"></div>' +
      '</div>';

      parent.innerHTML = html;
    }

    function verifyScenarioChoice(buttonNode, choice) {
      const scen = HANGAR_SCENARIOS[currentSession.index];
      const buttons = document.getElementById('scenOptionsNodeList').querySelectorAll('button');
      buttons.forEach(function(b) { b.disabled = true; });

      const feedback = document.getElementById('scenFeedback');

      if (choice === scen.correctVerb) {
        buttonNode.classList.add('selected-correct');
        feedback.className = "input-write-label feedback-correct";
        feedback.innerText = "✓ CORRECT MAINTENANCE DISCIPLINE!";
        
        setTimeout(function() {
          advanceNextStageWord();
        }, 1200);
      } else {
        buttonNode.classList.add('selected-incorrect');
        feedback.className = "input-write-label feedback-incorrect";
        feedback.innerText = "✗ MISTRIAL! DISCREPANCY PENALTY LAUNCHING.";
        currentSession.errors += 1;

        // Force written penalty drill for incorrect scenario verb
        setTimeout(function() {
          currentSession.step = "penalty";
          currentSession.queue[currentSession.index] = {
            en: scen.correctVerb,
            es: "Verbo correcto para este escenario.",
            ctx: "YOU MUST ALWAYS CHOOSE CORRECT VERBS TO BE COMPLIANT.",
            ctxEs: "Debe elegir verbos correctos para estar alineado."
          };
          renderActiveStage();
        }, 1200);
      }
    }

    // Play 9 Workout choices
    function renderDailyWorkoutMultipleChoices(parent, word) {
      const listVerbs = WORDS.filter(function(w) { return w.en !== word.en; }).map(function(x) { return x.en; });
      const randomDistractors = shuffleFisherYates(listVerbs).slice(0, 2);
      const choices = shuffleFisherYates([word.en, ...randomDistractors]);

      let sentenceStr = word.ctx;
      const rx = new RegExp(word.en, "gi");
      sentenceStr = sentenceStr.replace(rx, "__________");

      let html = '<div class="game-card">' +
        '<div style="font-weight: 800; font-size: 1rem; color: var(--faa-blue); margin-bottom: 8px;">DAILY WORKOUT - FILL THE BLANK</div>' +
        '<div class="game-context" style="font-size: 1.1rem; line-height: 1.6;">' + sentenceStr + '</div>' +
        '<div class="game-separator"></div>' +
        '<div class="dct-options-grid" id="workoutChoicesList">';

      choices.forEach(function(c) {
        html += '<button class="dct-option-btn" onclick="verifyWorkoutChoice(this, \'' + c + '\')">' + c + '</button>';
      });

      html += '</div>' +
        '<div id="workoutFeedback" class="input-write-label" style="margin-top: 16px; min-height: 20px;"></div>' +
      '</div>';

      parent.innerHTML = html;
    }

    function verifyWorkoutChoice(buttonNode, choice) {
      const word = currentSession.queue[currentSession.index];
      const buttons = document.getElementById('workoutChoicesList').querySelectorAll('button');
      buttons.forEach(function(b) { b.disabled = true; });
      const feedback = document.getElementById('workoutFeedback');

      if (choice === word.en) {
        buttonNode.classList.add('selected-correct');
        feedback.className = "input-write-label feedback-correct";
        feedback.innerText = "✓ ACCURATE PHRASE SELECTION!";

        // Save progress on correct choice
        const s = state.wordStates[word.en] || { errors: 0, streak: 0, mastered: false, hard: false };
        s.streak += 1;
        state.wordStates[word.en] = s;
        saveLocalStorageState();

        setTimeout(function() {
          advanceNextStageWord();
        }, 1200);
      } else {
        buttonNode.classList.add('selected-incorrect');
        feedback.className = "input-write-label feedback-incorrect";
        feedback.innerText = "✗ FAILING CHANNELS! PENALTY REDRILL TRIGGERED.";
        currentSession.errors += 1;

        // Save negative state
        const s = state.wordStates[word.en] || { errors: 0, streak: 0, mastered: false, hard: false };
        s.errors += 1;
        s.streak = 0;
        state.wordStates[word.en] = s;
        saveLocalStorageState();

        setTimeout(function() {
          currentSession.step = "penalty";
          renderActiveStage();
        }, 1200);
      }
    }

    // Step queue advances
    function advanceNextStageWord() {
      currentSession.index += 1;
      currentSession.tempErrors = 0;
      currentSession.step = "learn";

      if (currentSession.index < currentSession.queue.length) {
        renderActiveStage();
      } else {
        renderCompletionAwardScreen();
      }
    }

    // End Session Completion Awards grading
    function renderCompletionAwardScreen() {
      const errors = currentSession.errors;
      const total = currentSession.queue.length;
      let finalGrade = "100%";
      let finalTitle = "AVIADOR";
      let finalBadgeIcon = "🏆";
      let finalColor = "var(--accent-gold)";
      let finalAnimClass = "anim-glow";
      let finalMsg = "WELCOME TO VICTORY. A MECHANIC NEVER RETREATS, NEVER SURRENDERS, NEVER GIVES UP. THAT IS WHY WE ARE TECHNICIANS. NOW CONGRATULATIONS, YOU ARE THE BEST.";

      const sessionNum = state.stats.totalSessions + 1;

      if (errors === 0) {
        state.stats.aviadorSessions.push(sessionNum);
      } else if (errors <= 3) {
        finalGrade = "90%";
        finalTitle = "COPA";
        finalBadgeIcon = "🥇";
        finalColor = "var(--accent-orange)";
        finalAnimClass = "anim-shine";
        finalMsg = "EXCELLENT WORK. YOU ARE CLOSE TO PERFECTION. FIX THOSE SMALL ERRORS AND YOU WILL BE AVIADOR.";
        state.stats.copaSessions.push(sessionNum);
      } else if (errors <= 6) {
        finalGrade = "80%";
        finalTitle = "MEDALLA";
        finalBadgeIcon = "🥈";
        finalColor = "#cd7f32";
        finalAnimClass = "";
        finalMsg = "DO NOT CRY LIKE A LITTLE GIRL. YOU MADE MISTAKES, NOW LEARN FROM THEM AND PRACTICE AGAIN. YOU WILL ACHIEVE IT. A MECHANIC DOES NOT GIVE UP, A MECHANIC FIXES AND RETRIES.";
        state.stats.medallaSessions.push(sessionNum);
      } else {
        finalGrade = "<70%";
        finalTitle = "PELIGRO";
        finalBadgeIcon = "✈️";
        finalColor = "var(--alert-red)";
        finalAnimClass = "anim-shake-pulse";
        finalMsg = "WARNING: TOO MANY ERRORS. THIS AIRCRAFT NEEDS MAINTENANCE. GO BACK TO THE HANGAR AND PRACTICE MORE. YOU CAN DO IT.";
        state.stats.peligroSessions.push(sessionNum);
      }

      // Record session count
      state.stats.totalSessions = sessionNum;

      // Calculate streak increment
      calculateCurrentDailyStreak();
      
      saveLocalStorageState();

      // UI update
      document.getElementById('completeIcon').innerText = finalBadgeIcon;
      document.getElementById('completeIcon').className = "complete-icon " + finalAnimClass;
      document.getElementById('completeIcon').style.color = finalColor;
      document.getElementById('completeGrade').innerText = finalGrade;
      document.getElementById('completeGrade').style.color = finalColor;
      document.getElementById('completeTitle').innerText = finalTitle;
      document.getElementById('completeTitle').style.color = finalColor;
      document.getElementById('completeMessage').innerText = finalMsg;

      document.getElementById('statCompTotal').innerText = total + " Words";
      document.getElementById('statCompErrors').innerText = errors + " Errors Triggered";
      document.getElementById('statCompGrade').innerText = finalTitle + " RANK COMPLIED";

      navigateTo("screenComplete");
    }

    function calculateCurrentDailyStreak() {
      const todayStr = new Date().toISOString().split('T')[0];
      const lastStr = state.streak.lastDate;

      if (!lastStr) {
        state.streak.current = 1;
        state.streak.best = Math.max(state.streak.best, 1);
        state.streak.lastDate = todayStr;
      } else {
        const diff = Math.ceil(Math.abs(new Date(todayStr) - new Date(lastStr)) / (1000*3600*24));
        if (diff === 1) {
          state.streak.current += 1;
          state.streak.best = Math.max(state.streak.best, state.streak.current);
          state.streak.lastDate = todayStr;
        } else if (diff > 1) {
          state.streak.current = 1;
          state.streak.lastDate = todayStr;
        }
      }
    }

    function restartCurrentSessionQueue() {
      currentSession.index = 0;
      currentSession.step = "learn";
      currentSession.errors = 0;
      currentSession.tempErrors = 0;
      currentSession.queue = shuffleFisherYates(currentSession.queue);
      renderActiveStage();
      navigateTo("screenGame");
    }

    function advanceNextWordsQueue() {
      const mode = currentSession.mode;
      const playId = currentSession.playId;
      launchGame(mode);
    }

    function goToHomeMenu() {
      updateHomeDashboard();
      navigateTo("screenHome");
    }

    function pauseSession() {
      alert("Session status persisted locally inside active progress queues. Resume smoothly anytime.");
      goToHomeMenu();
    }

    // Startup sequence
    window.addEventListener('load', () => {
      loadLocalStorageState();
      updateHomeDashboard();
    });
  </script>
</body>
</html>`;

  // Create download blob
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'mma_a2.html';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
