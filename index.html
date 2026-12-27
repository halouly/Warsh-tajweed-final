<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>القارئ برواية ورش التفاعلي</title>
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#92400e">
    <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
    <meta http-equiv="Pragma" content="no-cache">
    <meta http-equiv="Expires" content="0">
    <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet">
    <style>
        /* ===== THEME ===== */
        /* Text colors are at least 4.5:1 on their background, borders of fields at least 3:1 */
        :root {
            --bg: #fffcf2; --panel: #ffffff; --field: #faf6ea; --text: #1c1917; --muted: #57534e;
            --accent: #92400e; --on-accent: #ffffff; --border: #e0d8c8; --field-border: #8c8378;
            --active-bg: #fdefc3; --word-bg: #f3cf8e; --danger: #b91c1c; --ok: #15803d;
            --sz: 32px; --lh: 2.8; --ws: normal; --max-w: 800px; --ctl-h: 230px;
            --ui: system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans Arabic', Arial, sans-serif;
        }
        body.dark {
            --bg: #121212; --panel: #1c1c1c; --field: #2a2a2a; --text: #f7f5f0; --muted: #cfcac0;
            --accent: #ffc94d; --on-accent: #161616; --border: #4a4a4a; --field-border: #9a958b;
            --active-bg: #262219; --word-bg: #403408; --danger: #ffb4b4; --ok: #90eeb0;
            color-scheme: dark;
        }

        * { font-variant-numeric: lining-nums tabular-nums; box-sizing: border-box; }
        html, body { overflow-x: hidden; max-width: 100vw; }
        body { font-family: 'Amiri', serif; background: var(--bg); color: var(--text); margin: 0; padding-bottom: calc(var(--ctl-h) + 24px); transition: background 0.3s, color 0.3s; }
        header, #controls, .popover, .mobile-menu, .modal, .letter-popup, .dev-banner { font-family: var(--ui); }
        button, select, input { font-family: inherit; font-size: 1rem; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--field-border); background: var(--field); color: var(--text); }
        button { cursor: pointer; }
        .popover, .mobile-menu { font-size: calc(1rem + var(--menu-fs-offset, 0rem)); }
        .popover button, .popover select, .popover input, .mobile-menu button { font-size: 1em !important; }
        input::placeholder { color: var(--muted); opacity: 1; }
        input[type="checkbox"], input[type="range"] { accent-color: var(--accent); padding: 0; }
        :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
        button.primary { background: var(--accent); color: var(--on-accent); border-color: var(--accent); font-weight: 600; }

        /* ===== HEADER ===== */
        header { position: sticky; top: 0; z-index: 900; background: var(--panel); border-bottom: 1px solid var(--border); padding: 6px 16px; min-height: 52px; display: flex; gap: 8px; justify-content: space-between; align-items: center; }
        h1 { margin: 0; font-size: 1.1rem; line-height: 1.5; color: var(--accent); text-align: center; }
        h1 bdi { font-family: 'Amiri', serif; font-size: 1.15em; }
        .tools { display: flex; gap: 4px; align-items: center; }
        .icon-btn { background: none; border: none; font-size: 1.15rem; min-width: 44px; min-height: 44px; padding: 5px; color: var(--text); }
        .icon-btn.on, .mobile-menu button.on { background: var(--accent); color: var(--on-accent); font-weight: 700; }
        .hamburger { display: none; background: none; border: none; font-size: 1.5rem; color: var(--text); min-width: 44px; min-height: 44px; padding: 0; }
        .dev-badge { border: 1px solid #7c3aed; color: #6d28d9; padding: 6px 8px; border-radius: 8px; font-size: 0.75rem; font-weight: 600; cursor: pointer; white-space: nowrap; }
        body.dark .dev-badge { color: #c4b5fd; }
        .dev-badge.active { background: #15803d; border-color: #15803d; color: #fff !important; }
        .dev-banner { background: rgba(139, 92, 246, 0.12); border-bottom: 1px solid rgba(139, 92, 246, 0.4); padding: 8px; text-align: center; font-size: 0.85rem; }

        /* ===== QURAN TEXT: always right to left, in both interface languages ===== */
        #display { direction: rtl; padding: 32px 20px; max-width: var(--max-w); margin: 0 auto; line-height: var(--lh); word-spacing: var(--ws); text-align: justify; overflow-wrap: break-word; }
        #basmala { text-align: center; margin-bottom: 20px; font-size: 1.5rem; line-height: 2; }
        .verse { display: inline; font-size: var(--sz); padding: 4px 0; position: relative; }
        .verse.active { background: var(--active-bg); box-shadow: 0 0 0 3px var(--active-bg); border-radius: 6px; }
        .ayah-end { white-space: nowrap; margin: 0 4px; }
        .num { display: inline-block; min-width: 2.1em; padding: 0 0.45em; line-height: 1.95; text-align: center; font-family: Arial, sans-serif; font-size: 15px; font-weight: 600; color: var(--accent); border: 1.5px solid var(--accent); border-radius: 2em; vertical-align: middle; cursor: pointer; word-spacing: 0; }
        .bm-icon { font-family: Arial, sans-serif; font-size: 18px; padding: 6px; color: var(--muted); cursor: pointer; vertical-align: middle; }
        .bm-icon.saved { color: var(--accent); }
        /* One ayah per line: chosen in the display settings, and always with a translation */
        .with-trans .verse, .by-line .verse { display: block; padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: start; }
        .verse-translation, .verse-translit { display: block; direction: ltr; text-align: left; font-family: var(--trans-font, Arial, Helvetica, sans-serif); font-size: var(--trans-sz, 1rem); line-height: 1.6; word-spacing: normal; margin: 0 0 6px; }
        .verse-translation { color: var(--text); }
        .verse-translit { color: var(--accent); }
        #basmala .verse-translation, #basmala .verse-translit { text-align: center; }
        .trans-note { display: block; font-size: 0.85rem; font-family: Arial, Helvetica, sans-serif; color: var(--muted); direction: ltr; word-spacing: normal; line-height: 1.5; }

        /* Tap a word: meaning card */
        .w { cursor: pointer; }
        .w.on { background: var(--word-bg); box-shadow: 0 0 0 2px var(--accent); border-radius: 6px; }
        body.dark .verse.active { box-shadow: 0 0 0 3px var(--active-bg), 0 0 0 4px #6b5a2a; }
        #word-card { display: none; position: fixed; left: 50%; transform: translateX(-50%); width: min(94vw, 460px); background: var(--panel); color: var(--text); border: 2px solid var(--accent); border-radius: 14px; padding: 10px 48px 14px; z-index: 1002; box-shadow: 0 6px 24px rgba(0,0,0,0.3); text-align: center; }
        #word-card.show { display: block; }
        #wc-ar { font-size: 2rem; line-height: 1.8; direction: rtl; }
        #wc-en { font-family: var(--ui); font-size: 1.15rem; font-weight: 700; }
        #wc-note { font-family: var(--ui); font-size: 0.95rem; line-height: 1.5; margin-top: 2px; color: var(--accent); }
        #wc-note:empty { display: none; }
        #wc-close { position: absolute; top: 2px; inset-inline-end: 2px; min-width: 44px; min-height: 44px; background: none; border: none; font-size: 1.1rem; }

        /* ===== PLAYER / NAVIGATION PANEL ===== */
        #controls { position: fixed; bottom: 0; left: 0; right: 0; z-index: 1000; background: var(--panel); border-top: 2px solid var(--accent); padding: 10px 12px calc(10px + env(safe-area-inset-bottom)); font-size: calc(1rem + var(--menu-fs-offset, 0rem)); }
        #controls.collapsed { display: none; }
        #controls .grid { display: grid; gap: 8px; max-width: 1040px; margin: 0 auto; grid-template-columns: 1.2fr 1.25fr 0.7fr; grid-template-areas: "surah surah surah" "reciter listen ayat" "pages pages pages" "opts opts opts" "play play play"; }
        #controls select, #controls button, #controls input[type="number"] { font-size: 1em; min-height: 42px; padding: 4px 6px; }
        #controls label { font-size: 0.8em; font-weight: 600; color: var(--muted); }
        .field { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .field select { width: 100%; min-width: 0; text-overflow: ellipsis; }
        .a-surah { grid-area: surah; } .a-reciter { grid-area: reciter; } .a-listen { grid-area: listen; } .a-ayat { grid-area: ayat; } .a-pages { grid-area: pages; } .a-opts { grid-area: opts; } .a-play { grid-area: play; }
        .line { display: flex; align-items: center; gap: 8px; min-width: 0; }
        .line select { flex: 1; min-width: 0; }
        .step { min-width: 46px; font-size: 1.4em !important; line-height: 1; }
        .a-pages { justify-content: center; }
        .a-pages.hidden, .a-pages #stop-here.hidden { display: none; }
        #controls #stop-here { line-height: 1.3; }
        #page-info { min-width: 5.5em; text-align: center; font-weight: 700; color: var(--accent); direction: ltr; }
        .a-opts { justify-content: space-between; flex-wrap: wrap; }
        #controls .check { display: inline-flex; align-items: center; gap: 8px; min-height: 36px; font-size: 0.95em; font-weight: 500; color: var(--text); cursor: pointer; }
        .check input { width: 20px; height: 20px; margin: 0; flex: none; }
        #controls #loop-count { width: 52px; min-height: 36px; text-align: center; }
        #custom-chunk-input { display: none; width: 100%; text-align: center; }
        #custom-chunk-input.show { display: block; }
        .a-play { padding-inline-end: 54px; }
        #controls #play-btn { flex: 1; max-width: 260px; min-height: 46px; }
        #controls #ui-stop-btn { min-width: 46px; min-height: 46px; }
        #status { flex: 1; min-width: 0; font-size: 0.9em; line-height: 1.35; font-weight: 600; color: var(--muted); text-align: start; }
        .controls-toggle { position: fixed; bottom: calc(11px + env(safe-area-inset-bottom)); inset-inline-end: max(12px, calc(50vw - 520px)); z-index: 1001; width: 46px; height: 46px; padding: 0; background: var(--field); color: var(--accent); border: 1.5px solid var(--accent); font-size: 1rem; line-height: 1; }
        body.controls-hidden { padding-bottom: 80px; }
        @media (min-width: 900px) {
            #controls .grid { grid-template-columns: 1.5fr 1.2fr 1fr 0.7fr; grid-template-areas: "surah reciter listen ayat" "pages pages pages pages" "opts opts play play"; align-items: end; }
            .a-opts { justify-content: flex-start; flex-wrap: nowrap; gap: 20px; white-space: nowrap; }
            header { display: grid; grid-template-columns: 1fr auto 1fr; }
            header > .tools:last-child { justify-self: end; }
            header .hamburger { display: none; }
        }

        /* Full screen: only the ayah choice and the player stay */
        .is-fullscreen header, .is-fullscreen .hide-on-fs { display: none !important; }
        .exit-fs-btn { display: none; }
        #controls .exit-fs-btn { background: #b91c1c; border-color: #b91c1c; color: #fff; min-height: 46px; }
        .is-fullscreen .exit-fs-btn { display: inline-block; }
        .is-fullscreen #controls .grid { display: flex; flex-wrap: wrap; align-items: end; }
        .is-fullscreen .a-play { flex: 1 1 100%; }
        :fullscreen, ::backdrop { background-color: var(--bg); }

        /* ===== PANELS (search, bookmarks, settings, legend) ===== */
        .popover { display: none; position: fixed; top: 60px; inset-inline-start: 20px; background: var(--panel); border: 1px solid var(--border); padding: 18px; border-radius: 12px; z-index: 2001; width: 360px; max-width: 100vw; max-height: calc(100vh - 90px); overflow-y: auto; box-shadow: 0 4px 18px rgba(0,0,0,0.25); text-align: start; }
        .popover.show { display: block; }
        .popover h2, .popover h3 { font-size: 1.2rem; margin: 0 0 14px; }
        .popover-backdrop { display: none; position: fixed; inset: 0; background: transparent; z-index: 2000; }
        .popover-backdrop.show { display: block; }
        .pop-item { padding: 12px 4px; border-bottom: 1px solid var(--border); cursor: pointer; display: flex; justify-content: space-between; gap: 10px; }
        .pop-item .snip { display: block; font-family: 'Amiri', serif; font-size: 1.1rem; color: var(--muted); direction: rtl; }
        .typo-row { margin-bottom: 12px; display: flex; flex-direction: column; gap: 4px; }
        .typo-row output { color: var(--accent); font-weight: 700; direction: ltr; }
        .typo-head { display: flex; justify-content: space-between; gap: 10px; }
        /* Sliders and A-/A+ go small to large, left to right, in both languages */
        .slide { direction: ltr; display: flex; align-items: center; gap: 10px; }
        .slide input { flex: 1; min-width: 0; height: 32px; margin: 0; direction: ltr; }
        .slide button { width: 44px; min-height: 40px; padding: 0; font-weight: 700; flex: none; }
        #typo-panel:not(.trans) .trans-only { display: none; }
        /* The text stays visible and undimmed while it is being adjusted */
        .popover-backdrop.clear { background: transparent; }
        @media (max-width: 768px) { #typo-panel { max-height: 52vh; } .wide-only { display: none !important; } }
        .legend-row { display: flex; align-items: center; gap: 14px; padding: 5px 0; }
        .legend-row b { width: 40px; flex: none; text-align: center; font-family: 'Amiri', serif; font-size: 1.7rem; line-height: 1.5; }
        .btn-danger-solid { background: #b91c1c; border-color: #b91c1c; color: #fff; }

        /* ===== PHONE MENU ===== */
        .mobile-menu { display: none; position: fixed; top: 0; bottom: 0; inset-inline-start: 0; width: min(280px, 82vw); background: var(--panel); border-inline-end: 1px solid var(--border); z-index: 1500; padding: 10px 12px; box-shadow: 0 0 24px rgba(0,0,0,0.3); flex-direction: column; gap: 4px; overflow-y: auto; }
        .mobile-menu.show { display: flex; }
        .mobile-menu-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 1499; }
        .mobile-menu-overlay.show { display: block; }
        .mobile-menu button { display: flex; align-items: center; gap: 14px; width: 100%; min-height: 48px; text-align: start; padding: 8px 12px; background: none; border: none; font-size: 1rem; }
        .mobile-menu button i { font-style: normal; width: 26px; text-align: center; flex: none; }
        .mobile-menu .mobile-menu-close { width: 48px; justify-content: center; align-self: flex-end; font-size: 1.2rem; }

        @media (max-width: 768px) {
            header { padding: 4px 8px; }
            header > div.tools:first-of-type { display: none; }
            .hamburger { display: block; }
            #display { padding: 18px 12px; }
            .with-trans .verse, .by-line .verse { padding: 8px 6px; }
            .popover { top: auto; bottom: 0; left: 0; right: 0; width: 100%; max-height: 75vh; border-radius: 16px 16px 0 0; padding: 20px 18px calc(20px + env(safe-area-inset-bottom)); animation: slideUp 0.25s ease-out; }
            .popover-backdrop { background: rgba(0,0,0,0.45); }
            .modal { width: 95vw !important; max-height: 85vh !important; }
            .letter-popup { width: 90vw !important; min-width: 0 !important; }
        }
        @media (min-width: 769px) { .mobile-menu, .mobile-menu-overlay { display: none !important; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

        /* ===== DEV MODE ===== */
        .letter-unit:hover { outline: 2px solid #8b5cf6; outline-offset: 1px; }
        .modal-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 2000; }
        .modal-overlay.show { display: flex; align-items: center; justify-content: center; }
        .modal { background: var(--panel); border-radius: 12px; max-width: 800px; max-height: 90vh; overflow: hidden; display: flex; flex-direction: column; }
        .modal-header { padding: 15px 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .modal-body { padding: 20px; overflow-y: auto; flex: 1; }
        .modal-tabs { display: flex; border-bottom: 1px solid var(--border); overflow-x: auto; }
        .modal-tab { padding: 12px 16px; cursor: pointer; border-bottom: 3px solid transparent; }
        .modal-tab.active { border-bottom-color: var(--accent); color: var(--accent); font-weight: 600; }
        .tab-content { display: none; }
        .tab-content.active { display: block; }
        .rule-card { border: 1px solid var(--border); border-radius: 8px; padding: 12px; margin-bottom: 10px; }
        .rule-card-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
        .color-preview { width: 40px; height: 40px; border-radius: 6px; border: 1px solid var(--border); }
        .color-input { width: 60px; height: 40px; padding: 2px; cursor: pointer; }
        .letter-popup { display: none; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: var(--panel); border-radius: 12px; padding: 20px; z-index: 3000; min-width: 280px; box-shadow: 0 10px 40px rgba(0,0,0,0.3); }
        .letter-popup.show { display: block; }
        .letter-preview { font-family: 'Amiri', serif; font-size: 4rem; text-align: center; margin: 15px 0; }
        .override-item { display: flex; align-items: center; justify-content: space-between; padding: 8px; border-bottom: 1px solid var(--border); }
        .override-letter { font-family: 'Amiri', serif; font-size: 1.5rem; min-width: 40px; }
        .modal-header, .modal-tabs { flex: none; }
        .modal input[type="text"], .modal input[type="password"] { min-width: 0; }
        .color-preview, .color-input { flex: none; }
    </style>
</head>
<body>
    <header>
        <button class="hamburger" onclick="toggleMobileMenu()">☰</button>
        <div class="tools">
            <button class="icon-btn" onclick="togglePanel('search-panel')" data-t="البحث|Search">🔍</button>
            <button class="icon-btn" onclick="togglePanel('bm-panel')" data-t="العلامات|Bookmarks">★</button>
            <button class="icon-btn" onclick="togglePanel('typo-panel')" data-t="إعدادات العرض|Display settings">T</button>
            <button class="icon-btn" onclick="togglePanel('legend-panel')" data-t="أحكام التجويد|Tajweed rules">📖</button>
            <button class="icon-btn" onclick="toggleTheme()" data-t="الوضع الليلي|Dark mode">🌗</button>
            <button class="icon-btn" onclick="toggleFullScreen()" data-t="شاشة كاملة|Full screen">⛶</button>
            <button class="icon-btn" onclick="toggleEnglishMode()" id="eng-btn">EN</button>
            <button class="icon-btn" onclick="toggleTranslitMode()" id="translit-btn" data-t="النطق اللاتيني|Transliteration">Aa</button>
        </div>
        <h1 id="surah-title">القارئ برواية ورش</h1>
        <div class="tools">
            <span id="dev-badge" class="dev-badge" onclick="toggleDevMode()">Dev Mode</span>
            <button class="icon-btn" id="dev-panel-btn" style="display:none" onclick="openDevPanel()">🎨</button>
        </div>
    </header>

    <!-- Mobile Slide Menu -->
    <div id="mobile-menu-overlay" class="mobile-menu-overlay" onclick="toggleMobileMenu()"></div>
    <div id="mobile-menu" class="mobile-menu">
        <button class="mobile-menu-close" onclick="toggleMobileMenu()" aria-label="✕">✕</button>
        <button onclick="toggleMobileMenu(); togglePanel('search-panel')" id="mm-search"><i>🔍</i><span></span></button>
        <button onclick="toggleMobileMenu(); togglePanel('bm-panel')" id="mm-bm"><i>★</i><span></span></button>
        <button onclick="toggleMobileMenu(); togglePanel('typo-panel')" id="mm-typo"><i>⚙</i><span></span></button>
        <button onclick="toggleMobileMenu(); togglePanel('legend-panel')" id="mm-legend"><i>📖</i><span></span></button>
        <button onclick="toggleMobileMenu(); toggleTheme()" id="mm-theme"><i>🌗</i><span></span></button>
        <button onclick="toggleMobileMenu(); toggleFullScreen()" id="mm-fs"><i>⛶</i><span></span></button>
        <button onclick="toggleMobileMenu(); toggleEnglishMode()" id="mm-eng"><i>EN</i><span></span></button>
        <button onclick="toggleMobileMenu(); toggleTranslitMode()" id="mm-translit"><i>Aa</i><span></span></button>
    </div>

    <!-- Dev Mode Banner -->
    <div id="dev-banner" class="dev-banner" style="display:none">
        🎨 Dev Mode Active - Click on any letter to change its color
        <span id="override-count"></span>
    </div>

    
    <!-- Legend Panel -->
    <div id="legend-panel" class="popover">
        <h2 id="ui-legend-title"></h2>
        <div id="legend-list"></div>
        <button id="ui-legend-close" onclick="closeAllPanels()" style="margin-top:14px; width:100%;"></button>
    </div>

    <div id="search-panel" class="popover">
        <h3 style="margin-top:0" id="ui-search-title">البحث</h3>
        <div style="display:flex; gap:5px; margin-bottom:10px;">
            <input type="text" id="search-input" dir="auto" onkeydown="if(event.key==='Enter')runGlobalSearch()" style="flex:1; min-width:0">
            <button class="primary" onclick="runGlobalSearch()" id="ui-search-btn">بحث</button>
        </div>
        <div id="search-status" style=" color:var(--muted); margin-bottom:5px;"></div>
        <div id="search-results" style="max-height:300px; overflow-y:auto;"></div>
    </div>
    <div id="bm-panel" class="popover"><h3 style="margin-top:0" id="ui-bm-title">العلامات المرجعية</h3><div id="bm-list">لا توجد علامات مرجعية بعد.</div></div>
    <div id="typo-panel" class="popover">
        <h3 id="ui-typo-title"></h3>
        <div class="typo-row"><span id="ui-flow-label"></span><select id="set-flow" aria-labelledby="ui-flow-label" onchange="setAyahLayout(this.value)" style="width:100%"><option value="flow" id="ui-flow-on"></option><option value="line" id="ui-flow-off"></option></select><small id="ui-flow-note" class="trans-only" style="color:var(--muted)"></small></div>
        <div class="typo-row"><div class="typo-head"><span id="ui-sz-label"></span><output id="out-sz"></output></div><div class="slide"><button onclick="stepSetting('sz', -1)">−</button><input type="range" id="set-sz" aria-labelledby="ui-sz-label" min="20" max="70" step="1" oninput="changeSetting('sz', this.value)"><button onclick="stepSetting('sz', 1)">+</button></div></div>
        <div class="typo-row"><div class="typo-head"><span id="ui-lh-label"></span><output id="out-lh"></output></div><div class="slide"><button onclick="stepSetting('lh', -1)">−</button><input type="range" id="set-lh" aria-labelledby="ui-lh-label" min="1.5" max="4" step="0.1" oninput="changeSetting('lh', this.value)"><button onclick="stepSetting('lh', 1)">+</button></div></div>
        <div class="typo-row"><div class="typo-head"><span id="ui-ws-label"></span><output id="out-ws"></output></div><div class="slide"><button onclick="stepSetting('ws', -1)">−</button><input type="range" id="set-ws" aria-labelledby="ui-ws-label" min="0" max="20" step="1" oninput="changeSetting('ws', this.value)"><button onclick="stepSetting('ws', 1)">+</button></div></div>
        <div class="typo-row wide-only"><div class="typo-head"><span id="ui-mw-label"></span><output id="out-max-w"></output></div><div class="slide"><button onclick="stepSetting('max-w', -1)">−</button><input type="range" id="set-max-w" aria-labelledby="ui-mw-label" min="400" max="1200" step="20" oninput="changeSetting('max-w', this.value)"><button onclick="stepSetting('max-w', 1)">+</button></div></div>
        <div class="typo-row trans-only"><div class="typo-head"><span id="ui-tsz-label"></span><output id="out-trans-sz"></output></div><div class="slide"><button onclick="stepSetting('trans-sz', -1)">−</button><input type="range" id="set-trans-sz" aria-labelledby="ui-tsz-label" min="12" max="28" step="1" oninput="changeSetting('trans-sz', this.value)"><button onclick="stepSetting('trans-sz', 1)">+</button></div></div>
        <div class="typo-row trans-only"><span id="ui-tfont-label"></span><select id="set-trans-font" aria-labelledby="ui-tfont-label" onchange="updateSetting('trans-font', this.value)" style="width:100%"><option value="Arial, Helvetica, sans-serif">Arial</option><option value="Georgia, serif">Georgia</option><option value="'Times New Roman', serif">Times New Roman</option><option value="Verdana, sans-serif">Verdana</option><option value="'Courier New', monospace">Courier New</option><option value="Tahoma, sans-serif">Tahoma</option></select></div>
        <div class="typo-row"><div class="typo-head"><span id="ui-menusz-label"></span><output id="out-menu"></output></div><div class="slide"><button onclick="stepSetting('menu', -1)">−</button><input type="range" id="set-menu" aria-labelledby="ui-menusz-label" min="80" max="140" step="5" oninput="changeSetting('menu', this.value)"><button onclick="stepSetting('menu', 1)">+</button></div></div>
        <button id="ui-reset-display" onclick="resetDisplay()" style="width:100%; margin-top:6px"></button>
        <button id="ui-clear-cache" class="btn-danger-solid" onclick="clearSavedFiles()" style="width:100%; margin-top:10px"></button>
        <button id="ui-typo-close" onclick="closeAllPanels()" style="width:100%; margin-top:10px"></button>
    </div>

    <div id="popover-backdrop" class="popover-backdrop" onclick="closeAllPanels()"></div>
    <div id="display">اختر سورة...</div>

    <div id="controls">
        <div class="grid">
            <div class="a-surah line hide-on-fs">
                <button id="ui-prev-surah" class="step" onclick="navSurah(-1)">‹</button>
                <select id="surah-select" onchange="changeSurah(this.value)"><option value="1">1. الفاتحة</option><option value="2">2. البقرة</option><option value="3">3. آل عمران</option><option value="4">4. النساء</option><option value="5">5. المائدة</option><option value="6">6. الأنعام</option><option value="7">7. الأعراف</option><option value="8">8. الأنفال</option><option value="9">9. التوبة</option><option value="10">10. يونس</option><option value="11">11. هود</option><option value="12">12. يوسف</option><option value="13">13. الرعد</option><option value="14">14. إبراهيم</option><option value="15">15. الحجر</option><option value="16">16. النحل</option><option value="17">17. الإسراء</option><option value="18">18. الكهف</option><option value="19">19. مريم</option><option value="20">20. طه</option><option value="21">21. الأنبياء</option><option value="22">22. الحج</option><option value="23">23. المؤمنون</option><option value="24">24. النور</option><option value="25">25. الفرقان</option><option value="26">26. الشعراء</option><option value="27">27. النمل</option><option value="28">28. القصص</option><option value="29">29. العنكبوت</option><option value="30">30. الروم</option><option value="31">31. لقمان</option><option value="32">32. السجدة</option><option value="33">33. الأحزاب</option><option value="34">34. سبأ</option><option value="35">35. فاطر</option><option value="36">36. يس</option><option value="37">37. الصافات</option><option value="38">38. ص</option><option value="39">39. الزمر</option><option value="40">40. غافر</option><option value="41">41. فصلت</option><option value="42">42. الشورى</option><option value="43">43. الزخرف</option><option value="44">44. الدخان</option><option value="45">45. الجاثية</option><option value="46">46. الأحقاف</option><option value="47">47. محمد</option><option value="48">48. الفتح</option><option value="49">49. الحجرات</option><option value="50">50. ق</option><option value="51">51. الذاريات</option><option value="52">52. الطور</option><option value="53">53. النجم</option><option value="54">54. القمر</option><option value="55">55. الرحمن</option><option value="56">56. الواقعة</option><option value="57">57. الحديد</option><option value="58">58. المجادلة</option><option value="59">59. الحشر</option><option value="60">60. الممتحنة</option><option value="61">61. الصف</option><option value="62">62. الجمعة</option><option value="63">63. المنافقون</option><option value="64">64. التغابن</option><option value="65">65. الطلاق</option><option value="66">66. التحريم</option><option value="67">67. الملك</option><option value="68">68. القلم</option><option value="69">69. الحاقة</option><option value="70">70. المعارج</option><option value="71">71. نوح</option><option value="72">72. الجن</option><option value="73">73. المزمل</option><option value="74">74. المدثر</option><option value="75">75. القيامة</option><option value="76">76. الإنسان</option><option value="77">77. المرسلات</option><option value="78">78. النبأ</option><option value="79">79. النازعات</option><option value="80">80. عبس</option><option value="81">81. التكوير</option><option value="82">82. الانفطار</option><option value="83">83. المطففين</option><option value="84">84. الانشقاق</option><option value="85">85. البروج</option><option value="86">86. الطارق</option><option value="87">87. الأعلى</option><option value="88">88. الغاشية</option><option value="89">89. الفجر</option><option value="90">90. البلد</option><option value="91">91. الشمس</option><option value="92">92. الليل</option><option value="93">93. الضحى</option><option value="94">94. الشرح</option><option value="95">95. التين</option><option value="96">96. العلق</option><option value="97">97. القدر</option><option value="98">98. البينة</option><option value="99">99. الزلزلة</option><option value="100">100. العاديات</option><option value="101">101. القارعة</option><option value="102">102. التكاثر</option><option value="103">103. العصر</option><option value="104">104. الهمزة</option><option value="105">105. الفيل</option><option value="106">106. قريش</option><option value="107">107. الماعون</option><option value="108">108. الكوثر</option><option value="109">109. الكافرون</option><option value="110">110. النصر</option><option value="111">111. المسد</option><option value="112">112. الإخلاص</option><option value="113">113. الفلق</option><option value="114">114. الناس</option></select>
                <button id="ui-next-surah" class="step" onclick="navSurah(1)">›</button>
            </div>
            <div class="a-reciter field hide-on-fs">
                <label id="ui-reciter-label" for="reciter-select"></label>
                <select id="reciter-select" onchange="changeReciter()">
                <option value="warsh/warsh_ibrahim_aldosary_128kbps">إبراهيم الدوسري</option>
                <option value="warsh/warsh_yassin_al_jazaery_64kbps">ياسين الجزائري</option>
                <option value="warsh/warsh_Abdul_Basit_128kbps">عبد الباسط عبد الصمد (ورش)</option>
                <option value="mp3quran/120">محمود خليل الحصري</option>
                <option value="mp3quran/80">عمر القزابري</option>
                <option value="mp3quran/317">هشام الهراز</option>
                <option value="mp3quran/16">العيون الكوشي</option>
                <option value="mp3quran/134">محمد سايد</option>
                <option value="mp3quran/10920">عبد المجيب بنكيران</option>
                <option value="mp3quran/10926">مصطفى غربي</option>
                </select>
            </div>
            <div class="a-listen field hide-on-fs">
                <label id="ui-listen-label" for="listen-mode"></label>
                <select id="listen-mode" onchange="changeListenMode()">
                    <option value="ayah" id="ui-listen-ayah">آية آية</option>
                    <option value="continuous" id="ui-listen-cont">متواصل</option>
                </select>
            </div>
            <div class="a-ayat field">
                <label id="ui-verses-label" for="view-mode"></label>
                <select id="view-mode" onchange="changeViewMode(this.value)">
                    <option value="all" id="ui-all-opt">الكل</option><option value="5">5</option><option value="10">10</option><option value="custom">#</option>
                </select>
                <input type="number" id="custom-chunk-input" min="1" max="286" onchange="setCustomChunk(this.value)">
            </div>
            <div id="page-controls" class="a-pages line hidden">
                <button id="ui-prev-page" class="step" onclick="changePage(-1)">‹</button>
                <span id="page-info"></span>
                <button id="ui-next-page" class="step" onclick="changePage(1)">›</button>
                <label class="check" id="stop-here"><input type="checkbox" id="stop-box" onchange="saveState()"> <span id="ui-stop-here"></span></label>
            </div>
            <div class="a-opts line hide-on-fs">
                <label class="check"><input type="checkbox" id="auto-next" onchange="saveState()"> <span id="ui-auto-next"></span></label>
                <span class="line"><label class="check"><input type="checkbox" id="loop-box"> <span id="ui-loop-label"></span></label>
                <input type="number" id="loop-count" value="0" min="0"></span>
            </div>
            <input type="hidden" id="v_start" value="1"><input type="hidden" id="v_end" value="1">
            <div class="a-play line">
                <button id="ui-stop-btn" onclick="stop()">⏹</button>
                <button class="primary" onclick="togglePlay()" id="play-btn"></button>
                <button class="exit-fs-btn" id="ui-exit-fs" onclick="document.exitFullscreen ? document.exitFullscreen() : (document.webkitExitFullscreen ? document.webkitExitFullscreen() : null); document.body.classList.remove('is-fullscreen');"></button>
                <div id="status" aria-live="polite"></div>
            </div>
        </div>
    </div>
    <div id="word-card" role="dialog" aria-live="polite">
        <button id="wc-close" onclick="closeWord()" aria-label="إغلاق">✕</button>
        <div id="wc-ar"></div>
        <div id="wc-en"></div>
        <div id="wc-note"></div>
    </div>
    <button class="controls-toggle" id="controls-toggle" onclick="toggleControlsPanel()">▼</button>

    <!-- Dev Panel Modal -->
    <div id="dev-modal-overlay" class="modal-overlay">
        <div class="modal" style="width: 700px;">
            <div class="modal-header">
                <h3>🎨 وضع المطور - محرر الألوان</h3>
                <button onclick="closeDevPanel()" style="font-size:1.5rem; background:none; border:none; cursor:pointer;">×</button>
            </div>
            <div class="modal-tabs">
            <div class="modal-tab active" onclick="showDevTab('conditions')">Conditions</div>
            <div class="modal-tab" onclick="showDevTab('overrides')">Overrides</div>
            <div class="modal-tab" onclick="showDevTab('rules')">Colors</div>
            <div class="modal-tab" onclick="showDevTab('github')">GitHub</div>
            </div>
            <div class="modal-body">
            <div id="tab-conditions" class="tab-content active">
            <p style="margin-top:0;color:var(--muted);">Edit detection conditions for each rule.</p>
            <div id="conditions-list"></div>
            <div style="margin-top:20px;padding-top:20px;border-top:1px solid var(--border);">
            <h4>مجموعات الحروف</h4>
            <div id="sets-list"></div>
            </div>
            <button onclick="resetAllConditions()" style="background:#b91c1c;color:white;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;">إعادة ضبط الكل</button>
            </div>
            <div id="tab-overrides" class="tab-content">
                    <p style="margin-top:0; color:var(--muted);">انقر على أي حرف في الآيات لتغيير لونه بشكل فردي.</p>
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                        <span>Active Overrides: <strong id="override-total">0</strong></span>
                        <button onclick="clearAllOverridesUI()" style="background:#b91c1c; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">مسح الكل</button>
                    </div>
                    <div id="override-list" style="max-height:300px; overflow-y:auto;"></div>
                </div>
                
                <!-- Rules Tab -->
                <div id="tab-rules" class="tab-content">
                    <div id="rules-list"></div>
                    <div style="margin-top:15px; display:flex; gap:10px;">
                        <button onclick="resetAllRules()">استعادة الافتراضي</button>
                        <button onclick="exportConfig()">تصدير JSON</button>
                    </div>
                </div>
                
                <!-- GitHub Tab -->
                <div id="tab-github" class="tab-content">
                    <p style="margin-top:0">Save your color configuration to GitHub.</p>
                    <div style="background:var(--field); padding:10px; border-radius:6px; font-family:monospace;  margin-bottom:15px;">
📁 your-repo/
├── 📁 data/
├── 📄 engine.js
├── 📄 index.html
├── 📄 tajweed-config.json  ← Saved here
                    </div>
                    <div style="display:grid; gap:10px;">
                        <div>
                            <label>رمز الوصول الشخصي</label>
                            <input type="password" id="gh-token" placeholder="ghp_xxx..." title="رمز الوصول" style="width:100%">
                        </div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                            <div>
                                <label>المالك (اسم المستخدم)</label>
                                <input type="text" id="gh-owner" placeholder="اسم المستخدم" title="المالك (اسم المستخدم)" style="width:100%">
                            </div>
                            <div>
                                <label>اسم المستودع</label>
                                <input type="text" id="gh-repo" placeholder="اسم المستودع" title="اسم المستودع" style="width:100%">
                            </div>
                        </div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                            <div>
                                <label>الفرع</label>
                                <input type="text" id="gh-branch" value="main" style="width:100%">
                            </div>
                            <div>
                                <label>مسار الملف</label>
                                <input type="text" id="gh-path" value="tajweed-config.json" style="width:100%">
                            </div>
                        </div>
                    </div>
                    <button onclick="saveToGitHub()" style="width:100%; margin-top:15px; padding:10px; background:#15803d; color:white; border:none; border-radius:6px; cursor:pointer; font-weight:bold;">
                        حفظ في GitHub
                    </button>
                    <div id="gh-status" style="margin-top:10px; text-align:center;"></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Letter Color Popup -->
    <div id="letter-popup" class="letter-popup">
        <h4 style="margin-top:0">تعديل لون الحرف</h4>
        <div class="letter-preview" id="letter-preview">ب</div>
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
            <label>اللون:</label>
            <input type="color" id="letter-color" style="width:50px; height:40px; cursor:pointer;">
            <input type="text" id="letter-color-text" style="flex:1" placeholder="#ff0000">
        </div>
        <div style="margin-bottom:15px;">
            <label><input type="checkbox" id="letter-bold"> Bold</label>
        </div>
        <div style="display:flex; gap:10px;">
            <button onclick="saveLetterColor()" style="flex:1; background:#15803d; color:white; border:none; padding:8px; border-radius:6px; cursor:pointer;">حفظ</button>
            <button onclick="removeLetterOverrideUI()" style="background:var(--field); border:none; padding:8px 15px; border-radius:6px; cursor:pointer;">إعادة ضبط</button>
            <button onclick="closeLetterPopup()" style="background:var(--field); border:none; padding:8px 15px; border-radius:6px; cursor:pointer;">إلغاء</button>
        </div>
    </div>

    <script src="engine.js"></script>
    <script>
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').then(reg => {
            reg.update();
            reg.addEventListener('updatefound', () => {
                const newWorker = reg.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'activated') { window.location.reload(); }
                });
            });
        });
    }

    // State
    let state = { surah: 1, chunkSize: 'all', offset: 1, data: null };
    let bookmarks = [], fullQuranCache = null, playing = false, stopReq = false, paused = false, stopRes = null;
    const aud = new Audio();
    let selectedLetter = null;
        let menuFsOffset = parseFloat(localStorage.getItem('menu_fs_offset')) || 0;
    document.documentElement.style.setProperty('--menu-fs-offset', menuFsOffset + 'rem');
    // Mapping from Condition Triggers to Rule Patterns
    const TRIGGER_PATTERN_MAP = {
        qalqalah: {
            'sukun': ['withSukun'],
            'shadda': ['withShadda'],
            'wordEnd': ['atEnd']
        },
        ghunnah: {
            'shadda': ['noonShadda', 'meemShadda'],
            'noonSakinah': ['ikhfa', 'iqlab', 'idghamGhunnah'],
            'meemSakinah': ['meemSakinah'],
            'tanween': ['ikhfa', 'iqlab', 'idghamGhunnah']
        },
        raHeavy: {
            'fatha': ['withFatha'],
            'damma': ['withDamma'],
            'tanweenFathDamm': ['withFatha', 'withDamma'],
            'sukunAfterHeavy': ['sukunAfterFatha', 'sukunAfterDamma']
        },
        raLight: {
            'kasra': ['withKasra'],
            'tanweenKasr': ['withKasra'],
            'sukunAfterLight': ['sukunAfterKasra']
        },
        madd: {
            'beforeHamza': ['beforeHamza'],
            'beforeSukun': ['beforeSukun', 'beforeShadda']
        },
        silent: {
            'lamShamsiyya': ['lamShamsiyya'],
            'idghamNoGhunnah': ['idghamNoGhunnah'],
            'idghamWithGhunnah': ['noonIdgham', 'meemIdgham']
        }
    };
    // Dev Mode Functions
    function toggleDevMode() {
        const badge = document.getElementById('dev-badge');
        const banner = document.getElementById('dev-banner');
        const panelBtn = document.getElementById('dev-panel-btn');
        const isDev = isDevMode();
        setDevMode(!isDev);
        if (!isDev) {
            badge.classList.add('active');
            badge.textContent = 'Dev Mode ON';
            banner.style.display = 'block';
            panelBtn.style.display = 'inline-block';
        } else {
            badge.classList.remove('active');
            badge.textContent = 'Dev Mode';
            banner.style.display = 'none';
            panelBtn.style.display = 'none';
        }
        render();
        updateOverrideCount();
    }

    function openDevPanel() {
    document.getElementById('dev-modal-overlay').classList.add('show');
    renderConditionsList();
    renderSetsList();
    renderRulesList();
    renderOverrideList();
}

    function closeDevPanel() {
        document.getElementById('dev-modal-overlay').classList.remove('show');
    }

    function showDevTab(tabName) {
        document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        event.target.classList.add('active');
        document.getElementById('tab-' + tabName).classList.add('active');
    }

  function renderRulesList() {
    const rules = getRules();
    const PATTERN_DEFS = {
        'tj-ghunnah': [{id:'noonShadda', label:'Noon with Shadda (نّ)'},{id:'meemShadda', label:'Meem with Shadda (مّ)'},{id:'ikhfa', label:'Ikhfa (ن + تثجدذزسشصضطظفقك)'},{id:'iqlab', label:'Iqlab (ن/م + ب)'},{id:'idghamGhunnah', label:'Idgham with Ghunnah'},{id:'meemSakinah', label:'Meem Sakinah before ب'}],
        'tj-qalqalah': [{id:'withSukun', label:'With Sukun'},{id:'withShadda', label:'With Shadda'},{id:'atEnd', label:'At End of Word'}],
        'tj-ra-heavy': [{id:'withFatha', label:'With Fatha'},{id:'withDamma', label:'With Damma'},{id:'sukunAfterFatha', label:'Sukun after Fatha'},{id:'sukunAfterDamma', label:'Sukun after Damma'},{id:'withShadda', label:'With Shadda'}],
        'tj-ra-light': [{id:'withKasra', label:'With Kasra'},{id:'sukunAfterKasra', label:'Sukun after Kasra'}],
        'tj-madd': [{id:'beforeHamza', label:'Before Hamza'},{id:'beforeSukun', label:'Before Sukun'},{id:'beforeShadda', label:'Before Shadda'}],
        'tj-madd-jaiz': [{id:'aridSukun', label:'Long vowel before the last letter of an ayah'},{id:'aridLeen', label:'Leen (وْ / يْ after fatha) before the last letter'},{id:'badal', label:'Madd badal (ءَامَنُواْ)'}],
        'tj-silent': [{id:'lamShamsiyya', label:'Lam Shamsiyya'},{id:'idghamNoGhunnah', label:'Idgham without Ghunnah'},{id:'noonIdgham', label:'Noon in Idgham'},{id:'meemIdgham', label:'Meem in Idgham'}]
    };
    const html = rules.map(r => {
        const isCustom = r.id.startsWith('tj-custom-');
        const patternDefs = PATTERN_DEFS[r.id];
        let patternsHtml = '';
        if (patternDefs && r.patterns) {
            patternsHtml = '<div style="margin-top:10px;padding:10px;background:var(--field);border-radius:6px"><div style="font-size:0.85rem;color:var(--muted);margin-bottom:8px">Conditions:</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:6px">' + patternDefs.map(p => '<div style="display:flex;align-items:center;gap:6px;padding:4px 8px;background:var(--panel);border-radius:4px;border:1px solid var(--border)"><input type="checkbox" id="pat-' + r.id + '-' + p.id + '" ' + (r.patterns[p.id] !== false ? 'checked' : '') + ' onchange="updatePatternUI(\'' + r.id + '\',\'' + p.id + '\',this.checked)" style="cursor:pointer"><label for="pat-' + r.id + '-' + p.id + '" style="cursor:pointer;font-size:0.85rem">' + p.label + '</label></div>').join('') + '</div></div>';
        }
        return '<div class="rule-card"><div class="rule-card-header"><div><strong>' + r.name + '</strong> (' + r.nameAr + ')' + (isCustom ? ' <span style="background:#15803d;color:white;padding:2px 6px;border-radius:4px;font-size:0.7rem;margin-left:5px">CUSTOM</span>' : '') + '</div><div>' + (isCustom ? '<button class="btn-small btn-danger" onclick="deleteRuleUI(\'' + r.id + '\')">حذف</button> ' : '') + '<button class="btn-small btn-secondary" onclick="resetSingleRuleUI(\'' + r.id + '\')">إعادة ضبط</button></div></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><div class="color-preview" style="background:' + r.color + '"></div><input type="color" value="' + r.color + '" onchange="updateRuleColorUI(\'' + r.id + '\',this.value)" class="color-input"><input type="text" value="' + r.color + '" onchange="updateRuleColorUI(\'' + r.id + '\',this.value)" style="flex:1"><label><input type="checkbox" ' + (r.bold ? 'checked' : '') + ' onchange="updateRuleBold(\'' + r.id + '\',this.checked)"> Bold</label></div><div style="display:flex;align-items:center;gap:10px"><label style="min-width:60px;font-size:0.85rem;color:var(--muted)">الحروف:</label><input type="text" value="' + (r.letters || '') + '" onchange="updateRuleLettersUI(\'' + r.id + '\',this.value)" style="flex:1;font-family:\'Amiri\',serif;font-size:1.2rem;direction:rtl;padding:8px;border:1px solid var(--border);border-radius:6px" placeholder="Arabic letters..."></div>' + patternsHtml + '</div>';
    }).join('');
    document.getElementById('rules-list').innerHTML = '<div style="background:var(--field);border:2px dashed #22c55e;border-radius:8px;padding:15px;margin-bottom:15px"><h4 style="margin:0 0 10px 0;color:var(--ok)">➕ إضافة قاعدة جديدة</h4><div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap"><div><label style="font-size:0.8rem">الاسم</label><input type="text" id="new-rule-name" placeholder="My Rule" style="width:120px"></div><div><label style="font-size:0.8rem">عربي</label><input type="text" id="new-rule-name-ar" placeholder="اسم" style="width:80px;direction:rtl"></div><div><label style="font-size:0.8rem">Color</label><input type="color" id="new-rule-color" value="#ff0000" style="width:50px;height:32px"></div><button onclick="addNewRuleUI()" class="btn-small btn-success" style="padding:8px 15px">إضافة</button></div></div>' + html + '<div style="margin-top:15px;display:flex;gap:10px"><button onclick="resetAllRulesUI()" class="btn-small btn-secondary">إعادة ضبط الكل</button><button onclick="exportConfig()" class="btn-small">تصدير JSON</button></div>';
}
function updatePatternUI(ruleId, patternId, enabled) { updateRulePattern(ruleId, patternId, enabled); render(); }
    function updateRuleColorUI(ruleId, color) { updateRuleColor(ruleId, color); renderRulesList(); render(); injectDynamicCSS(); }
function updateRuleBold(ruleId, bold) { updateRuleProperty(ruleId, 'bold', bold); renderRulesList(); render(); injectDynamicCSS(); }
function updateRuleLettersUI(ruleId, letters) { updateRuleLetters(ruleId, letters); render(); }
function addNewRuleUI() { const name = document.getElementById('new-rule-name').value.trim(); const nameAr = document.getElementById('new-rule-name-ar').value.trim(); const color = document.getElementById('new-rule-color').value; if (!name) { alert('Please enter a rule name'); return; } addNewRule(name, nameAr, color); document.getElementById('new-rule-name').value = ''; document.getElementById('new-rule-name-ar').value = ''; renderRulesList(); injectDynamicCSS(); }
function deleteRuleUI(ruleId) { if (confirm('Delete this custom rule?')) { deleteRule(ruleId); renderRulesList(); render(); injectDynamicCSS(); } }
function resetSingleRuleUI(ruleId) { const defaultRule = DEFAULT_RULES ? DEFAULT_RULES.find(r => r.id === ruleId) : null; if (defaultRule) { const rules = getRules(); const rule = rules.find(r => r.id === ruleId); if (rule) { rule.color = defaultRule.defaultColor; rule.bold = defaultRule.bold; rule.patterns = JSON.parse(JSON.stringify(defaultRule.patterns || {})); saveConfig(); renderRulesList(); render(); injectDynamicCSS(); } } }
function resetAllRulesUI() { resetRules(); renderRulesList(); render(); injectDynamicCSS(); }
    function renderOverrideList() { const overrides = getOverrides(); const list = document.getElementById('override-list'); if (overrides.length === 0) { list.innerHTML = '<div style="text-align:center; color:var(--muted); padding:20px;">No letter overrides yet. Click on letters to add.</div>'; return; } list.innerHTML = overrides.map((o, i) => `<div class="override-item"><div style="display:flex; align-items:center; gap:10px;"><span class="override-letter" style="color:${o.color}">${o.letter}</span><div style=" color:var(--muted);">Surah ${o.surah}, Verse ${o.verse}, Position ${o.charIndex}</div></div><button onclick="removeOverrideUI(${i})" style="background:none; border:none; color:var(--danger); cursor:pointer; font-size:1rem;">✕</button></div>`).join(''); document.getElementById('override-total').textContent = overrides.length; }
    function removeOverrideUI(index) { const overrides = getOverrides(); const o = overrides[index]; removeLetterOverride(o.surah, o.verse, o.charIndex); renderOverrideList(); render(); updateOverrideCount(); }
    function clearAllOverridesUI() { clearAllOverrides(); renderOverrideList(); render(); updateOverrideCount(); }
    function updateOverrideCount() { const count = getOverrides().length; const el = document.getElementById('override-count'); el.textContent = count > 0 ? `| ${count} overrides` : ''; }
    document.addEventListener('click', function(e) { if (!isDevMode()) return; const letterUnit = e.target.closest('.letter-unit'); if (!letterUnit) return; e.preventDefault(); e.stopPropagation(); selectedLetter = { index: parseInt(letterUnit.dataset.letterIndex), surah: parseInt(letterUnit.dataset.surah), verse: parseInt(letterUnit.dataset.verse), letter: letterUnit.dataset.letter }; const overrides = getOverrides(); const existing = overrides.find(o => o.surah === selectedLetter.surah && o.verse === selectedLetter.verse && o.charIndex === selectedLetter.index); const computedStyle = window.getComputedStyle(letterUnit); const currentColor = existing ? existing.color : (computedStyle.color || '#000000'); const currentBold = existing ? existing.bold : (computedStyle.fontWeight === 'bold'); let hexColor = currentColor; if (currentColor.startsWith('rgb')) { const rgb = currentColor.match(/\d+/g); if (rgb) { hexColor = '#' + rgb.slice(0,3).map(x => parseInt(x).toString(16).padStart(2,'0')).join(''); } } document.getElementById('letter-preview').textContent = selectedLetter.letter; document.getElementById('letter-preview').style.color = hexColor; document.getElementById('letter-color').value = hexColor; document.getElementById('letter-color-text').value = hexColor; document.getElementById('letter-bold').checked = currentBold; document.getElementById('letter-popup').classList.add('show'); });
    function saveLetterColor() { if (!selectedLetter) return; const color = document.getElementById('letter-color-text').value || document.getElementById('letter-color').value; const bold = document.getElementById('letter-bold').checked; setLetterOverride(selectedLetter.surah, selectedLetter.verse, selectedLetter.index, selectedLetter.letter, color, bold); closeLetterPopup(); injectDynamicCSS(); render(); renderOverrideList(); updateOverrideCount(); }
    function removeLetterOverrideUI() { if (!selectedLetter) return; removeLetterOverride(selectedLetter.surah, selectedLetter.verse, selectedLetter.index); closeLetterPopup(); render(); renderOverrideList(); updateOverrideCount(); }
    function closeLetterPopup() { document.getElementById('letter-popup').classList.remove('show'); selectedLetter = null; }
    document.getElementById('letter-color').addEventListener('input', function() { document.getElementById('letter-color-text').value = this.value; });
    document.getElementById('letter-color-text').addEventListener('input', function() { if (/^#[0-9A-Fa-f]{6}$/.test(this.value)) { document.getElementById('letter-color').value = this.value; } });
    async function saveToGitHub() { const token = document.getElementById('gh-token').value; const owner = document.getElementById('gh-owner').value; const repo = document.getElementById('gh-repo').value; const branch = document.getElementById('gh-branch').value || 'main'; const path = document.getElementById('gh-path').value || 'tajweed-config.json'; const status = document.getElementById('gh-status'); if (!token || !owner || !repo) { status.innerHTML = '<span style="color:var(--danger)">Please fill in all fields</span>'; return; } status.innerHTML = 'Checking file...'; try { const config = getConfig(); const content = btoa(unescape(encodeURIComponent(JSON.stringify(config, null, 2)))); let sha = null; const getUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${branch}`; const getRes = await fetch(getUrl, { headers: { 'Authorization': `token ${token}`, 'Accept': 'application/vnd.github.v3+json', 'User-Agent': 'Warsh-Reader-App' } }); if (getRes.ok) { const data = await getRes.json(); sha = data.sha; status.innerHTML = 'Updating existing file...'; } else if (getRes.status === 404) { status.innerHTML = 'Creating new file...'; } else { const errData = await getRes.json(); throw new Error('GET failed: ' + (errData.message || getRes.status)); } const body = { message: `Update tajweed config - ${new Date().toISOString()}`, content: content, branch: branch }; if (sha) body.sha = sha; const putRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, { method: 'PUT', headers: { 'Authorization': `token ${token}`, 'Accept': 'application/vnd.github.v3+json', 'User-Agent': 'Warsh-Reader-App', 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); if (!putRes.ok) { const err = await putRes.json(); throw new Error(err.message || 'Failed to save'); } status.innerHTML = '<span style="color:var(--ok)">✓ تم الحفظ بنجاح!</span>'; localStorage.setItem('warsh_github_config', JSON.stringify({ token, owner, repo, branch, path })); } catch(e) { status.innerHTML = `<span style="color:var(--danger)">Error: ${e.message}</span>`; } }
    function exportConfig() { const config = getConfig(); const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'tajweed-config.json'; a.click(); URL.revokeObjectURL(url); }
function renderConditionsList() { const conditions = getConditions(); const triggerOptions = getTriggerOptions(); const rules = getRules(); const conditionKeys = ['qalqalah', 'ghunnah', 'heavy', 'raHeavy', 'raLight', 'madd', 'silent', 'special']; let html = ''; conditionKeys.forEach(key => { const cond = conditions[key]; const rule = rules.find(r => r.id === cond.id); const color = rule ? rule.color : '#666'; const triggers = triggerOptions[key] || []; html += `<div class="condition-card" id="cond-card-${key}" style="border:1px solid var(--border); border-radius:8px; margin-bottom:12px;"><div style="display:flex; justify-content:space-between; align-items:center; padding:12px 15px; background:var(--bg); cursor:pointer; border-bottom:1px solid var(--border);" onclick="toggleConditionCard('${key}')"><div><span style="display:inline-block; width:12px; height:12px; background:${color}; border-radius:50%; margin-left:8px;"></span><strong>${cond.name}</strong> <span style="color:var(--muted); font-size:0.85rem;">(${cond.nameAr})</span></div><span id="toggle-${key}">▼</span></div><div id="cond-body-${key}" style="padding:15px; display:none;"><div style="display:flex; gap:10px; margin-bottom:10px; align-items:center;"><label style="min-width:80px; font-weight:bold;">الحروف:</label><input type="text" value="${cond.letters}" onchange="updateConditionLetters('${key}', this.value)" style="flex:1; direction:rtl; font-family:'Amiri',serif; font-size:1.2rem; padding:8px; border:1px solid var(--border); border-radius:6px;"></div>${triggers.length > 0 ? `<div style="margin-top:12px;"><label style="font-weight:bold; margin-bottom:8px; display:block;">المحفزات:</label><div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(180px, 1fr)); gap:8px;">${triggers.map(t => { const patterns = TRIGGER_PATTERN_MAP[key]?.[t.id]; let isActive = false; if (patterns) { isActive = patterns.every(p => isPatternEnabled(cond.id, p)); } else { isActive = cond.triggers.includes(t.id); } return `<div class="trigger-item ${isActive ? 'active' : ''}" onclick="toggleTrigger('${key}', '${t.id}')" style="display:flex; align-items:center; gap:8px; padding:8px 12px; border:1px solid var(--border); border-radius:6px; cursor:pointer; ${isActive ? 'background:var(--active-bg); border-color:var(--accent);' : ''}"><span style="width:18px; height:18px; border:2px solid var(--border); border-radius:4px; display:flex; align-items:center; justify-content:center; ${isActive ? 'background:var(--accent); border-color:var(--accent);' : ''}">${isActive ? '<span style="color:white; font-size:12px;">✓</span>' : ''}</span><span>${t.label}</span></div>`; }).join('')}</div></div>` : ''}</div></div>`; }); document.getElementById('conditions-list').innerHTML = html; }
function toggleConditionCard(key) { const body = document.getElementById('cond-body-' + key); const toggle = document.getElementById('toggle-' + key); if (body.style.display === 'none') { body.style.display = 'block'; toggle.textContent = '▲'; } else { body.style.display = 'none'; toggle.textContent = '▼'; } }
function updateConditionLetters(key, value) { updateCondition(key, { letters: value }); render(); }
function toggleTrigger(condKey, triggerId) { const conditions = getConditions(); const cond = conditions[condKey]; if (!cond) return; const patterns = TRIGGER_PATTERN_MAP[condKey]?.[triggerId]; const ruleId = cond.id; if (patterns && ruleId) { const isActive = patterns.every(p => isPatternEnabled(ruleId, p)); const newState = !isActive; patterns.forEach(p => updateRulePattern(ruleId, p, newState)); } let triggers = [...cond.triggers]; const idx = triggers.indexOf(triggerId); if (idx >= 0) { triggers.splice(idx, 1); } else { triggers.push(triggerId); } updateCondition(condKey, { triggers }); renderConditionsList(); render(); }
function renderSetsList() { const sets = getSets(); const setLabels = { idghamWithGhunnah: 'Idgham with Ghunnah (ينمو)', idghamNoGhunnah: 'Idgham no Ghunnah (لر)', ikhfa: 'Ikhfa Letters', lamShamsiyya: 'Lam Shamsiyya Letters', hamzaالحروف: 'Hamza Forms' }; let html = ''; Object.keys(sets).forEach(key => { html += `<div style="display:flex; align-items:center; gap:15px; padding:10px; border:1px solid var(--border); border-radius:6px; margin-bottom:8px;"><label style="min-width:160px; font-weight:bold; ">${setLabels[key] || key}</label><input type="text" value="${sets[key]}" onchange="updateSetUI('${key}', this.value)" style="flex:1; direction:rtl; font-family:'Amiri',serif; font-size:1.2rem; padding:8px; border:1px solid var(--border); border-radius:6px;"></div>`; }); document.getElementById('sets-list').innerHTML = html; }
function updateSetUI(key, value) { updateSet(key, value); render(); }
function resetAllConditions() { if (confirm('Reset all conditions and letter sets to defaults?')) { resetConditions(); resetSets(); renderConditionsList(); renderSetsList(); render(); } }
    // === English Translation Mode ===
    let englishMode = false;
    let translationCache = {};

    function toggleEnglishMode() {
        englishMode = !englishMode;
        if (englishMode) {
            fetchTranslation(state.surah).then(() => render());
            fetchWordByWord(state.surah).then(() => render());
        }
        render();
        saveState();
        updateUILanguage();
        if (openWord) drawWord();
    }

    const SURAH_EN = ["Al-Fātiḥah", "Al-Baqarah", "Āl-‘Imrān", "An-Nisā’", "Al-Mā’idah", "Al-An‘ām", "Al-A‘rāf", "Al-Anfāl", "At-Taubah", "Yūnus", "Hūd", "Yūsuf", "Ar-Ra‘d", "Ibrāhīm", "Al-Ḥijr", "An-Naḥl", "Al-Isrā’", "Al-Kahf", "Maryam", "Ṭā-Hā", "Al-Anbiyā’", "Al-Ḥajj", "Al-Mu’minūn", "An-Nūr", "Al-Furqān", "Ash-Shu‘arā’", "An-Naml", "Al-Qaṣaṣ", "Al-‘Ankabūt", "Ar-Rūm", "Luqmān", "As-Sajdah", "Al-Aḥzāb", "Saba’", "Fāṭir", "Yā-Sīn", "Aṣ-Ṣāffāt", "Ṣād", "Az-Zumar", "Ghāfir", "Fuṣṣilat", "Ash-Shūra", "Az-Zukhruf", "Ad-Dukhān", "Al-Jāthiyah", "Al-Aḥqāf", "Muḥammad", "Al-Fatḥ", "Al-Ḥujurāt", "Qāf", "Adh-Dhāriyāt", "Aṭ-Ṭūr", "An-Najm", "Al-Qamar", "Ar-Raḥmān", "Al-Wāqi‘ah", "Al-Ḥadīd", "Al-Mujādilah", "Al-Ḥashr", "Al-Mumtaḥanah", "Aṣ-Ṣaff", "Al-Jumu‘ah", "Al-Munāfiqūn", "At-Taghābun", "Aṭ-Ṭalāq", "At-Taḥrīm", "Al-Mulk", "Al-Qalam", "Al-Ḥāqqah", "Al-Ma‘ārij", "Nūḥ", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyāmah", "Al-Insān", "Al-Mursalāt", "An-Naba’", "An-Nāzi‘āt", "‘Abasa", "At-Takwīr", "Al-Infiṭār", "Al-Muṭaffifīn", "Al-Inshiqāq", "Al-Burūj", "Aṭ-Ṭāriq", "Al-A‘lā", "Al-Ghāshiyah", "Al-Fajr", "Al-Balad", "Ash-Shams", "Al-Lail", "Aḍ-Ḍuḥā", "Ash-Sharḥ", "At-Tīn", "Al-‘Alaq", "Al-Qadr", "Al-Bayyinah", "Az-Zalzalah", "Al-‘Ādiyāt", "Al-Qāri‘ah", "At-Takāthur", "Al-‘Aṣr", "Al-Humazah", "Al-Fīl", "Quraish", "Al-Mā‘ūn", "Al-Kauthar", "Al-Kāfirūn", "An-Naṣr", "Al-Masad", "Al-Ikhlāṣ", "Al-Falaq", "An-Nās"];
    const RECITER_EN = {"warsh/warsh_ibrahim_aldosary_128kbps": "Ibrahim Al-Dosari", "warsh/warsh_yassin_al_jazaery_64kbps": "Yassin Al-Jazaery", "warsh/warsh_Abdul_Basit_128kbps": "Abdul Basit Abdul Samad", "mp3quran/120": "Mahmoud Khalil Al-Husary", "mp3quran/80": "Omar Al-Qazabri", "mp3quran/317": "Hisham Al-Harraz", "mp3quran/16": "Laayoun El Kouchi", "mp3quran/134": "Mohammad Saayed", "mp3quran/10920": "Abdelmoujib Benkirane", "mp3quran/10926": "Mustapha Gharbi"};
    const LEGEND = [
        ['نّ', 'tj-ghunnah', 'الغنة (حركتان)', 'Ghunnah: nasal sound (2 counts)'],
        ['ق', 'tj-qalqalah', 'القلقلة', 'Qalqalah: slight bounce'],
        ['ط', 'tj-heavy', 'التفخيم', 'Heavy letters'],
        ['ر', 'tj-ra-heavy', 'الراء المفخمة', 'Heavy ra'],
        ['ر', 'tj-ra-light', 'الراء المرققة', 'Light ra'],
        ['آ', 'tj-madd', 'المد (6 حركات)', 'Madd: long vowel (6 counts)'],
        ['آ', 'tj-madd-jaiz', 'المد الجائز: البدل، والعارض عند الوقف (2 أو 4 أو 6 حركات)', "Madd ja'iz: badal, or stopping at the end of an ayah (2, 4 or 6 counts)"],
        ['ا', 'tj-silent', 'حروف صامتة (لا تنطق)', 'Silent letters'],
        ['ء', 'tj-special', 'أحكام خاصة (ورش)', 'Special to Warsh']
    ];
    function say(ar, en) { return englishMode ? en : ar; }
    function idleLabels() {
        document.getElementById('play-btn').textContent = !playing ? say('▶ تشغيل', '▶ Play') : paused ? say('▶ استئناف', '▶ Resume') : say('⏸ إيقاف مؤقت', '⏸ Pause');
    }
    function renderLegend() {
        const rules = getRules();
        document.getElementById('legend-list').innerHTML = LEGEND.map(([letter, id, ar, en]) => {
            const rule = rules.find(r => r.id === id);
            return `<div class="legend-row"><b style="color:${rule ? (window.colorVar || String)(rule.color) : 'inherit'}">${letter}</b><span>${say(ar, en)}</span></div>`;
        }).join('');
    }
    function surahNameAr(n) { const o = document.getElementById('surah-select').options[n - 1]; return o ? (o.dataset.ar || o.text).replace(/^\d+\.\s*/, '') : ''; }
    function setTitle() {
        const h = document.getElementById('surah-title'), d = state.data;
        if (!d) { h.textContent = say('القارئ برواية ورش', 'Warsh Quran Reader'); return; }
        h.innerHTML = say(`${d.id}. <bdi>${d.name_ar}</bdi>`, `${d.id}. ${d.name_en} <bdi>${d.name_ar}</bdi>`);
    }

    // The whole interface follows the language: words, direction and side. The Quran text stays right to left.
    function updateUILanguage() {
        const root = document.documentElement;
        root.lang = say('ar', 'en'); root.dir = say('rtl', 'ltr');
        const text = {
            'ui-verses-label': ['الآيات', 'Ayat'], 'ui-all-opt': ['الكل', 'All'], 'ui-reciter-label': ['القارئ', 'Reciter'],
            'ui-listen-label': ['الاستماع', 'Listen'], 'ui-listen-ayah': ['آية آية', 'By ayah'], 'ui-listen-cont': ['متواصل', 'Continuous'],
            'ui-stop-here': ['التوقف عند آخر آية معروضة', 'Stop at the last ayah shown'], 'ui-auto-next': ['السورة التالية تلقائيًا', 'Auto next surah'], 'ui-loop-label': ['تكرار', 'Repeat'], 'ui-exit-fs': ['✕ خروج', '✕ Exit'],
            'ui-search-title': ['البحث', 'Search'], 'ui-search-btn': ['بحث', 'Search'], 'ui-bm-title': ['العلامات المرجعية', 'Bookmarks'],
            'ui-legend-title': ['أحكام التجويد', 'Tajweed Rules'], 'ui-legend-close': ['إغلاق', 'Close'],
            'ui-sz-label': ['حجم النص', 'Arabic text size'], 'ui-lh-label': ['ارتفاع السطر', 'Line height'], 'ui-ws-label': ['المسافة بين الكلمات', 'Word spacing'],
            'ui-mw-label': ['عرض المحتوى', 'Content width'], 'ui-tsz-label': ['حجم الترجمة', 'Translation size'], 'ui-tfont-label': ['خط الترجمة', 'Translation font'],
            'ui-menusz-label': ['حجم نص القوائم', 'Menu text size'], 'ui-clear-cache': ['مسح الذاكرة المؤقتة', 'Clear cache'],
            'ui-flow-label': ['ترتيب الآيات', 'Ayah layout'], 'ui-flow-on': ['متتابعة كالمصحف', 'Continuous, like a mushaf'], 'ui-flow-off': ['كل آية في سطر', 'Each ayah on its own line'], 'ui-flow-note': ['مع الترجمة تبدأ كل آية في سطر جديد', 'With a translation, each ayah is always on its own line'],
            'ui-typo-title': ['إعدادات العرض', 'Display settings'], 'ui-reset-display': ['استعادة الإعدادات الافتراضية', 'Reset to default'], 'ui-typo-close': ['إغلاق', 'Close']
        };
        for (const id in text) document.getElementById(id).textContent = say(...text[id]);
        const menu = { search: ['البحث', 'Search'], bm: ['العلامات', 'Bookmarks'], typo: ['إعدادات العرض', 'Display settings'], legend: ['أحكام التجويد', 'Tajweed rules'], theme: ['الوضع الليلي', 'Dark mode'], fs: ['شاشة كاملة', 'Full screen'], eng: ['English', 'العربية'], translit: ['النطق اللاتيني', 'Transliteration'] };
        for (const k in menu) document.querySelector('#mm-' + k + ' span').textContent = say(...menu[k]);
        document.querySelector('#mm-eng i').textContent = document.getElementById('eng-btn').textContent = say('EN', 'ع');
        const labels = {
            'ui-prev-surah': ['السورة السابقة', 'Previous surah'], 'ui-next-surah': ['السورة التالية', 'Next surah'], 'surah-select': ['اختر سورة', 'Choose a surah'],
            'ui-prev-page': ['الآيات السابقة', 'Previous ayat'], 'ui-next-page': ['الآيات التالية', 'Next ayat'], 'ui-stop-btn': ['إيقاف', 'Stop'],
            'loop-count': ['عدد مرات التكرار (0 = مستمر)', 'Number of repeats (0 = no limit)'], 'custom-chunk-input': ['عدد الآيات', 'Number of ayat'],
            'controls-toggle': ['إظهار أو إخفاء لوحة التحكم', 'Show or hide the controls'], 'wc-close': ['إغلاق', 'Close'], 'eng-btn': ['English', 'العربية']
        };
        for (const id in labels) { const el = document.getElementById(id); el.title = say(...labels[id]); el.setAttribute('aria-label', el.title); }
        document.querySelectorAll('header .icon-btn[data-t]').forEach(b => { b.title = say(...b.dataset.t.split('|')); b.setAttribute('aria-label', b.title); });
        document.getElementById('search-input').placeholder = say('اكتب كلمة...', 'Type an Arabic word...');
        document.querySelectorAll('#surah-select option').forEach((o, i) => { o.dataset.ar = o.dataset.ar || o.text; o.text = say(o.dataset.ar, `${i + 1}. ${SURAH_EN[i]}`); });
        document.querySelectorAll('#reciter-select option').forEach(o => { o.text = reciterName(o.value); });
        setTitle(); renderLegend(); renderBMList(); idleLabels();
        if (!playing) showAvailability();
    }

    async function fetchTranslation(surahNum) {
        if (translationCache[surahNum]) return;
        try {
            const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/en.sahih`);
            if (!res.ok) throw new Error('API error');
            const json = await res.json();
            const verses = {};
            json.data.ayahs.forEach(a => {
                verses[a.numberInSurah] = a.text;
            });
            translationCache[surahNum] = verses;
        } catch (e) {
            console.error('Translation fetch failed:', e);
        }
    }

    async function fetchWordByWord(surahNum) {
        if (translationCache['wbw_' + surahNum]) return;
        try {
            delete translationCache['err_' + surahNum];
            const verses = {};
            // Fetch page by page: the matching below needs every ayah of the surah
            for (let page = 1; page; ) {
                const res = await fetch(`https://api.quran.com/api/v4/verses/by_chapter/${surahNum}?language=en&words=true&per_page=50&page=${page}&word_fields=text_uthmani,translation`);
                if (!res.ok) throw new Error('WBW API error');
                const json = await res.json();
                json.verses.forEach(v => {
                    verses[v.verse_number] = v.words
                        .filter(w => w.char_type_name === 'word')
                        .map(w => ({ ar: w.text_uthmani, en: w.translation.text }));
                });
                page = json.pagination && json.pagination.next_page;
            }
            translationCache['wbw_' + surahNum] = verses;
        } catch (e) {
            translationCache['err_' + surahNum] = true;
            console.error('Word-by-word fetch failed:', e);
        }
    }

    // ===== WARSH <-> HAFS AYAH MATCHING =====
    // Translations are numbered by the Hafs (Kufan) count; this mushaf follows the Warsh (Madani) count.
    // Match the two word by word, for lookup only: the displayed Quran text is never changed.
    function wordKey(w) {
        return w.replace(/[\u0670\u06E5\u06E6\u06D2]/g, '').replace(/[^\u0621-\u064A\u0671\u06CC]/g, '')
            .replace(/[\u0621-\u0627\u0671\u0648-\u064A\u06CC\u0640]/g, '');
    }
    // warsh: array of ayah texts. hafs: array of ayat, each an array of words.
    // Returns, for each Warsh ayah, the list of [hafsAyahIndex, wordIndex] it contains, or null if unsure.
    function matchAyat(warsh, hafs) {
        const A = [], B = [];
        warsh.forEach((t, v) => t.split(/\s+/).forEach(w => { const k = wordKey(w); if (/[\u0621-\u064A\u0671]/.test(w)) A.push([k, v]); }));
        hafs.forEach((ws, v) => ws.forEach((w, i) => w.split(/\s+/).forEach(x => { if (/[\u0621-\u064A\u0671]/.test(x)) B.push([wordKey(x), v, i]); })));
        const n = A.length, m = B.length, band = Math.abs(n - m) + 60, W = 2 * band + 1;
        const cost = new Float64Array((n + 1) * W).fill(1e9), from = new Uint8Array((n + 1) * W);
        const at = (i, j) => i * W + (j - i + band);
        const ok = (i, j) => j >= 0 && j <= m && Math.abs(j - i) <= band;
        for (let i = 0; i <= n; i++) for (let j = Math.max(0, i - band); j <= Math.min(m, i + band); j++) {
            if (!i && !j) { cost[at(0, 0)] = 0; continue; }
            let best = 1e9, dir = 0;
            if (i && j && ok(i - 1, j - 1)) { const a = A[i - 1][0], b = B[j - 1][0]; const c = cost[at(i - 1, j - 1)] + (a === b ? 0 : a[0] === b[0] ? 0.6 : 1.2); if (c < best) { best = c; dir = 1; } }
            if (i && ok(i - 1, j)) { const c = cost[at(i - 1, j)] + 1; if (c < best) { best = c; dir = 2; } }
            if (j && ok(i, j - 1)) { const c = cost[at(i, j - 1)] + 1; if (c < best) { best = c; dir = 3; } }
            cost[at(i, j)] = best; from[at(i, j)] = dir;
        }
        if (cost[at(n, m)] > Math.max(3, m * 0.15)) return null;
        const owner = new Array(m).fill(-1), partner = new Array(n).fill(-1);
        for (let i = n, j = m; i || j;) { const d = from[at(i, j)]; if (d === 1) { owner[j - 1] = A[i - 1][1]; partner[i - 1] = j - 1; i--; j--; } else if (d === 2) i--; else j--; }
        // A Hafs word with no direct partner stays with the word next to it
        for (let j = 0; j < m; j++) if (owner[j] < 0 && j && B[j - 1][1] === B[j][1]) owner[j] = owner[j - 1];
        for (let j = m - 1; j >= 0; j--) if (owner[j] < 0 && j < m - 1) owner[j] = owner[j + 1];
        const out = warsh.map(() => []);
        owner.forEach((v, j) => { const l = v >= 0 && out[v], last = l && l[l.length - 1]; if (l && !(last && last[0] === B[j][1] && last[1] === B[j][2])) l.push([B[j][1], B[j][2]]); });
        // Two Warsh words that the Hafs list writes as one (مَا لِے، وَأَن لَّوِ): both get that word
        const paired = partner.slice();
        paired.forEach((j, i) => {
            if (j >= 0) return;
            if (i + 1 < n && paired[i + 1] >= 0 && [A[i][0], A[i][0].replace(/ن$/, '')].some(k => k + A[i + 1][0] === B[paired[i + 1]][0])) partner[i] = paired[i + 1];
            else if (i && paired[i - 1] >= 0 && A[i - 1][0] + A[i][0] === B[paired[i - 1]][0]) partner[i] = paired[i - 1];
        });
        out.words = warsh.map(() => []);
        A.forEach((a, i) => out.words[a[1]].push(partner[i] < 0 ? null : [B[partner[i]][1], B[partner[i]][2]]));
        return out;
    }

    // For the surah on screen: which Hafs-numbered words belong to each displayed ayah.
    // undefined = still loading, false = could not be matched safely (then no English is shown)
    function ayahMap() {
        const s = state.surah, wbw = translationCache['wbw_' + s];
        if (translationCache['err_' + s]) return false;
        if (!wbw || !state.data || state.data.id !== s) return undefined;
        if (translationCache['map_' + s] === undefined) {
            const hafs = Object.keys(wbw).map(Number).sort((a, b) => a - b).map(n => wbw[n].map(w => w.ar));
            translationCache['map_' + s] = matchAyat(state.data.verses, hafs) || false;
        }
        return translationCache['map_' + s];
    }

    function englishFor(n) {
        const s = state.surah, map = ayahMap(), text = translationCache[s];
        if (!map || !map[n - 1] || !map[n - 1].length) return '';
        const words = map[n - 1], ayat = [...new Set(words.map(w => w[0]))];
        let out = '';
        if (text) {
            // Displayed ayat that share one of these Hafs ayat
            const shared = map.map((l, i) => l.some(w => ayat.includes(w[0])) ? i + 1 : 0).filter(Boolean);
            const note = shared.length > 1 ? `<span class="trans-note">Ayat ${shared[0]}–${shared[shared.length - 1]} are translated together</span>` : '';
            out += `<span class="verse-translation">${ayat.map(h => text[h + 1] || '').join(' ')}${note}</span>`;
        }
        return out;
    }

    // ===== TAP A WORD =====
    // Words that Warsh reads differently from Hafs (not just pronunciation rules such as dropping a hamza).
    // The meanings come from a Hafs word list, so these are marked. Format: surah:ayah.word ayah.word|...
    const WARSH_DIFF = new Set('1:4.1|2:9.6 10.12 58.16 61.52 81.7 85.11 85.49 91.24 98.8 119.7 125.7 132.1 136.21 140.2 165.18 168.11 177.2 177.9 177.10 177.18 184.17 184.18 184.19 189.16 189.17 207.6 207.10 212.7 213.18 235.17 235.20 239.6 244.8 245.24 248.23 250.15 259.53 265.13 265.17 271.13 273.12 280.7 280.9 282.99 282.100 284.18 284.21|3:13.15 21.7 37.8 37.9 38.3 48.26 56.6 67.8 77.7 78.9 78.24 79.2 79.6 80.5 80.7 82.4 82.14 83.19 97.13 115.2 115.6 120.14 125.15 133.1 146.4 157.7 157.14 158.2 161.5 169.2 176.2 178.2 180.2 188.2 188.14|4:1.21 5.9 11.20 12.77 13.8 14.7 24.11 29.12 31.11 33.9 40.9 42.8 68.12 72.9 93.15 94.6 127.13 139.2 144.4 151.12 153.13 162.8|5:22.13 43.4 46.9 55.1 56.5 69.14 71.6 83.5 97.13 97.14 97.28 97.29 109.12 112.37 121.4|6:24.4 28.11 28.14 34.4 34.9 55.25 56.5 64.12 65.3 81.4 84.8 90.6 97.3 97.4 101.6 112.12 115.16 116.2 120.22 123.3 125.18 126.16 129.2 142.11 142.25 143.11 153.35 163.2|7:2.14 25.10 28.30 30.19 56.5 56.29 104.2 110.2 116.9 126.15 141.9 144.7 157.4 158.23 161.16 161.18 164.15 165.15 172.9 186.7 190.6 193.6 202.2|8:9.11 11.2 18.4 18.5 43.8 60.2 65.2 66.2 66.15 67.8 67.10 71.2|9:30.3 30.14 37.2 37.6 61.4 61.7 61.9 66.8 66.12 66.13 74.2 100.18 104.11 108.1 110.2 110.3 110.12 110.13 111.11 114.3 118.5 118.17|10:2.25 3.29 5.20 23.16 33.3 35.22 45.2 65.2 88.14 96.5 103.9|11:24.11 28.14 30.9 40.11 41.6 42.13 46.12 65.13 67.7 70.9 108.3 111.1 111.3|12:5.2 10.9 12.4 13.3 15.8 19.8 23.11 62.2 64.14 76.26 109.7 110.8 110.11|13:4.8 4.9 4.10 4.11 4.13 4.21 5.8 19.13 34.30 36.10 40.5 43.15|14:3.1 21.9 27.2 44.2 49.2|15:8.2 8.3 54.8|16:12.7 12.8 17.7 20.2 27.10 37.8 43.7 62.17 66.6 80.15 90.16 96.8|17:35.6 38.4 42.7 44.1 49.6 55.10 64.9 76.11 90.6 98.11|18:16.19 17.5 18.1 18.20 33.4 34.3 35.23 41.2 43.9 54.19 58.7 62.11 69.5 73.10 73.16 75.12 80.3 84.1 85.13 86.7 87.2 89.2 89.8 90.19 94.11 99.13|19:7.14 22.12 24.5 33.5 35.1 51.7 58.7 68.8 69.10 70.8 72.8 91.1|20:11.9 52.5 57.14 60.10 62.2 68.5 76.6 116.1|21:4.1 7.6 25.8 47.12 79.5 103.6 111.1|22:15.16 23.13 27.2 29.13 38.13 38.18 57.2 60.8|23:20.5 21.6 27.16 51.8 53.1 56.1 68.4 83.7 86.5 93.1 111.2|24:1.9 6.12 7.2 7.3 9.1 9.2 9.3 9.4 11.8 15.11 21.6 21.10 27.18 34.5 38.6 44.4 50.7 55.2|25:17.2 19.6 25.2 38.2 44.2 48.5 67.7|26:35.2 44.6 52.5 56.3 149.5 176.3 182.2 187.3 216.1 223.2|27:7.13 22.1 25.12 25.14 51.11 53.6 61.12 64.16 65.10 69.4 84.11 89.17 90.3 91.9|28:29.23 32.14 34.10 39.12 48.21 57.14 82.21|29:24.9 26.8 38.2 42.5|30:9.3 21.13 38.5 49.3 53.5 53.10 53.17 56.3|31:5.13 6.12 12.7 15.1 15.5 16.1 17.2 22.4 29.8|32:9.6|33:1.2 4.13 6.1 7.4 13.8 13.14 20.1 21.7 28.2 30.2 32.2 36.12 38.4 40.11 40.12 45.2 50.2 50.33 50.36 53.7 53.31 56.6 59.2 68.8|34:3.11 5.11 9.20 15.5 16.10 17.6 17.8 20.2 40.2 40.5|35:40.24|36:4.1 8.5 8.8 21.1 31.3 32.4 38.1 40.5 48.8 54.6 67.3 67.7 69.1 75.2|37:6.5 8.2 16.6 53.6 102.6 126.1 126.2 126.3 130.3 155.2 164.2|38:12.5 45.3 56.4 62.2 83.2|39:10.1 61.4 66.8 68.10 70.11|40:5.3 20.5 26.13 37.3 37.15 58.9|41:15.7 18.2 18.3|42:3.1 23.12 28.5 30.10 32.1 48.14 48.16|43:4.5 9.5 17.2 18.5 18.8 23.1 34.5 36.5 53.4 57.9 68.1 80.2 88.1 89.6|44:6.1 42.2 44.2 48.4|45:10.11 15.7 20.12 22.24|46:11.12 14.4 14.7 14.9 15.3 15.5 15.8 18.5 24.8 24.10|47:5.12 23.2 27.15|48:10.21 10.23 17.17 17.25|49:2.9 12.24|50:30.2 40.4 44.2|51:49.7|52:19.8 26.6 43.7|53:49.4 50.1|55:20.1|56:22.5 50.8 65.6|57:11.8 25.8|58:2.2 3.2 10.5 11.9 18.10|59:14.15|60:3.8 4.4 6.5 12.2|61:8.7 8.8 14.5 14.6|63:4.12 5.9|64:9.13 9.16|65:1.2 3.14 3.15 8.14 11.6 11.21|66:1.2 3.3 4.9 5.6 8.25 9.2 12.14|68:32.4 51.5|69:11.5 42.6|70:11.8 16.1 33.3 43.8|71:23.7|72:3.1 4.1 5.1 6.1 7.1 8.1 9.1 10.1 11.1 12.1 13.1 14.1 17.8 19.1 20.1|73:18.10 18.11|74:5.1 49.3 55.2|75:3.1 7.2 35.1 36.6|76:4.4 15.8 16.1 21.1|77:6.3 23.1 33.2|78:19.1 25.3 37.1 37.6|79:11.1 16.6 18.6|80:4.3 6.3 25.1|82:7.4|83:31.6|84:12.1|85:22.3|86:4.4|88:11.2 11.4|89:20.2|90:5.1 7.1|91:15.1|93:11.4|98:6.16 7.9|104:3.1|111:4.2'.split('|').flatMap(x => { const [s, l] = x.split(':'); return l.split(' ').map(p => s + ':' + p); }));
    const BASMALA_EN = ['In (the) name', '(of) Allah', 'the Most Gracious', 'the Most Merciful'];
    let openWord = null; // { s, n, i }: surah, ayah as displayed (0 = the basmala heading), word index

    // Wraps each word of the finished ayah HTML in its own element. The text itself is not touched.
    function wrapWords(html) {
        if (isDevMode()) return html;
        let i = 0;
        return (html.match(/(?:<[^>]*>|[^<\s])+|\s+/g) || []).map(p => /[\u0621-\u064A\u0671]/.test(p.replace(/<[^>]*>/g, '')) ? `<span class="w" data-w="${i++}">${p}</span>` : p).join('');
    }

    function tapAyah(e, n) {
        const w = e.target.closest('.w');
        if (!w || isDevMode()) { if (n) pick(n); return; }
        // While something is playing, a word tap only shows the meaning; the ayah number jumps
        if (n && !playing) { document.getElementById('v_start').value = n; document.querySelectorAll('.verse.active').forEach(x => x.classList.remove('active')); document.getElementById('v' + n).classList.add('active'); }
        showWord(n, +w.dataset.w);
    }

    function wordElement() { return openWord && document.querySelector((openWord.n ? '#v' + openWord.n : '#basmala') + ` .w[data-w="${openWord.i}"]`); }

    async function showWord(n, i) {
        const me = openWord = { s: state.surah, n, i };
        drawWord();
        if (n && !translationCache['wbw_' + me.s]) {
            me.loading = true; drawWord();
            await fetchWordByWord(me.s);
            me.loading = false;
            if (openWord === me) drawWord();
        }
    }

    function drawWord() {
        document.querySelectorAll('.w.on').forEach(x => x.classList.remove('on'));
        const el = wordElement(), card = document.getElementById('word-card');
        if (!el || openWord.s !== state.surah) { closeWord(); return; }
        const { s, n, i, loading } = openWord;
        el.classList.add('on');
        document.getElementById('wc-ar').innerHTML = el.innerHTML;
        const en = document.getElementById('wc-en'), note = document.getElementById('wc-note');
        note.textContent = '';
        if (!n) en.textContent = BASMALA_EN[i] || '';
        else if (loading) en.textContent = say('جاري التحميل...', 'Loading...');
        else {
            const map = ayahMap(), at = map && map.words[n - 1][i], hafs = at && translationCache['wbw_' + s][at[0] + 1][at[1]];
            en.textContent = hafs && hafs.en ? hafs.en : translationCache['err_' + s] ? say('تعذر تحميل المعنى. تحقق من الاتصال ثم اضغط الكلمة مرة أخرى.', 'Could not load the meaning. Check your connection, then tap the word again.') : say('لا يوجد معنى لهذه الكلمة', 'No meaning found for this word');
            if (hafs && WARSH_DIFF.has(`${s}:${n}.${i + 1}`)) note.textContent = say('(على رواية حفص)', '(based on Hafs reading)');
        }
        const controls = document.getElementById('controls');
        card.style.bottom = (controls.classList.contains('collapsed') ? 66 : controls.offsetHeight + 8) + 'px';
        card.classList.add('show');
        document.body.style.paddingBottom = parseInt(card.style.bottom) + card.offsetHeight + 24 + 'px'; // so the last ayah can scroll clear of the card
        const hidden = el.getBoundingClientRect().bottom + 12 - card.getBoundingClientRect().top;
        if (hidden > 0) window.scrollBy({ top: hidden, behavior: 'smooth' });
    }

    function closeWord() {
        openWord = null;
        document.querySelectorAll('.w.on').forEach(x => x.classList.remove('on'));
        document.getElementById('word-card').classList.remove('show');
        document.body.style.paddingBottom = '';
    }

    let translitMode = false;

    function toggleTranslitMode() {
        translitMode = !translitMode;
        document.getElementById('translit-btn').classList.toggle('on', translitMode);
        document.getElementById('mm-translit').classList.toggle('on', translitMode);
        render();
    }

    function transliterate(text) {
        const map = {
            'ب':'b','ت':'t','ث':'th','ج':'j','ح':'ḥ','خ':'kh','د':'d','ذ':'dh',
            'ر':'r','ز':'z','س':'s','ش':'sh','ص':'ṣ','ض':'ḍ','ط':'ṭ','ظ':'ẓ',
            'ع':'ʿ','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n',
            'ه':'h','و':'w','ي':'y','ء':'ʾ','ة':'h',
            'أ':'ʾ','إ':'ʾ','ؤ':'ʾ','ئ':'ʾ','ٱ':''
        };
        const FATHA = '\u064E', KASRA = '\u0650', DAMMA = '\u064F';
        const SUKUN = '\u0652', SHADDA = '\u0651';
        const TAN_F = '\u064B', TAN_K = '\u064D', TAN_D = '\u064C';
        const ALIF_KHANJAR = '\u0670', MADD_SIGN = '\u0653';

        let out = '';
        for (let i = 0; i < text.length; i++) {
            const c = text[i];
            const code = c.charCodeAt(0);

            if (c === ' ') { out += ' '; continue; }

            // Skip diacritics here — handled when processing the letter before them
            if ((code >= 0x064B && code <= 0x0652) || code === 0x0670 || code === 0x0653 || (code >= 0x06D6 && code <= 0x06ED)) continue;

            // Skip non-Arabic
            if (code < 0x0600 || code > 0x06FF) continue;

            // Alif — check if it's a madd vowel (long 'a' after fatha)
            if (c === 'ا' || c === 'ى' || c === '\u0670') {
                // These are vowel carriers, usually elongate previous fatha to ā
                // Only add ā if not already handled
                if (out.length > 0 && out[out.length - 1] === 'a') {
                    out = out.slice(0, -1) + 'ā';
                } else if (c === 'ى') {
                    out += 'ā';
                }
                continue;
            }

            // Alif with madda
            if (c === 'آ') { out += 'ʾā'; continue; }

            const latin = map[c];
            if (!latin && latin !== '') continue;

            // Collect diacritics after this letter
            let diacs = [];
            for (let j = i + 1; j < text.length; j++) {
                const dc = text[j].charCodeAt(0);
                if ((dc >= 0x064B && dc <= 0x0652) || dc === 0x0670 || dc === 0x0653 || (dc >= 0x06D6 && dc <= 0x06ED)) {
                    diacs.push(text[j]);
                } else break;
            }

            const hasShadda = diacs.includes(SHADDA);
            const hasFatha = diacs.includes(FATHA);
            const hasKasra = diacs.includes(KASRA);
            const hasDamma = diacs.includes(DAMMA);
            const hasSukun = diacs.includes(SUKUN);
            const hasTanF = diacs.includes(TAN_F);
            const hasTanK = diacs.includes(TAN_K);
            const hasTanD = diacs.includes(TAN_D);
            const hasKhanjar = diacs.includes(ALIF_KHANJAR);
            const hasMaddSign = diacs.includes(MADD_SIGN);

            // Output consonant (doubled if shadda)
            if (hasShadda) { out += latin + latin; }
            else { out += latin; }

            // Output vowel
            if (hasMaddSign || hasKhanjar) { out += 'ā'; }
            else if (hasFatha) {
                // Check if next letter is alif/alif maqsura (long ā) — don't add short 'a' yet, let alif handle it
                let nextChar = '';
                for (let j = i + 1; j < text.length; j++) {
                    const nc = text[j].charCodeAt(0);
                    if ((nc >= 0x064B && nc <= 0x0652) || nc === 0x0670 || nc === 0x0653 || (nc >= 0x06D6 && nc <= 0x06ED)) continue;
                    nextChar = text[j]; break;
                }
                if (nextChar === 'ا' || nextChar === 'ى' || nextChar === '\u0670') { out += 'a'; } // will become ā when alif is processed
                else { out += 'a'; }
            }
            else if (hasKasra) {
                let nextChar = '';
                for (let j = i + 1; j < text.length; j++) {
                    const nc = text[j].charCodeAt(0);
                    if ((nc >= 0x064B && nc <= 0x0652) || nc === 0x0670 || nc === 0x0653 || (nc >= 0x06D6 && nc <= 0x06ED)) continue;
                    nextChar = text[j]; break;
                }
                if (nextChar === 'ي') { out += 'ī'; }
                else { out += 'i'; }
            }
            else if (hasDamma) {
                let nextChar = '';
                for (let j = i + 1; j < text.length; j++) {
                    const nc = text[j].charCodeAt(0);
                    if ((nc >= 0x064B && nc <= 0x0652) || nc === 0x0670 || nc === 0x0653 || (nc >= 0x06D6 && nc <= 0x06ED)) continue;
                    nextChar = text[j]; break;
                }
                if (nextChar === 'و') { out += 'ū'; }
                else { out += 'u'; }
            }
            else if (hasTanF) { out += 'an'; }
            else if (hasTanK) { out += 'in'; }
            else if (hasTanD) { out += 'un'; }

            // Waw/Ya as madd vowels — skip them if already handled via kasra+ya or damma+waw
            if (c === 'و' && out.endsWith('ū')) continue;
            if (c === 'ي' && out.endsWith('ī')) continue;
        }
        return out;
    }

    // Original app functions

    // Saved data that is missing or damaged must never stop the app from opening
    function readSaved(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { console.warn('Ignored damaged ' + key); return null; } }

    function init() {
        const saved = readSaved('warsh_state');
        if(saved) {
            state.surah = saved.surah || 1; 
            state.chunkSize = saved.chunkSize || 'all'; 
            state.offset = saved.offset || 1;
            const known = ALL_RECITERS.some(r => r.value === saved.reciter);
            document.getElementById('listen-mode').value = saved.listenMode === 'continuous' || (known && !hasAyahFiles(saved.reciter)) ? 'continuous' : 'ayah';
            fillReciters(saved.reciter);
            document.getElementById('auto-next').checked = !!saved.autoNext;
            document.getElementById('stop-box').checked = !!saved.stopHere;
            englishMode = !!saved.english;
            if (saved.ayahLayout === 'line') ayahLayout = 'line';
            if(saved.theme === 'dark') document.body.classList.add('dark');
            if(saved.css) Object.keys(saved.css).forEach(k => document.documentElement.style.setProperty(k, saved.css[k]));
            document.getElementById('view-mode').value = state.chunkSize === 'all' ? 'all' : (state.chunkSize > 10 ? 'custom' : state.chunkSize);
            updateNavVisibility();
        }
        document.getElementById('surah-select').value = state.surah;
        const bm = readSaved('warsh_bookmarks'); if (Array.isArray(bm)) bookmarks = bm.filter(b => b && b.s >= 1 && b.s <= 114 && b.v >= 1);
        updateUILanguage();
        changeSurah(state.surah, true);
        const ghConfig = readSaved('warsh_github_config');
        if (ghConfig) { document.getElementById('gh-token').value = ghConfig.token || ''; document.getElementById('gh-owner').value = ghConfig.owner || ''; document.getElementById('gh-repo').value = ghConfig.repo || ''; document.getElementById('gh-branch').value = ghConfig.branch || 'main'; document.getElementById('gh-path').value = ghConfig.path || 'tajweed-config.json'; }
        updateOverrideCount();
        injectDynamicCSS();
    }

    function saveState() {
        localStorage.setItem('warsh_state', JSON.stringify({
            surah: state.surah, chunkSize: state.chunkSize, offset: state.offset,
            reciter: document.getElementById('reciter-select').value,
            listenMode: document.getElementById('listen-mode').value,
            autoNext: document.getElementById('auto-next').checked,
            stopHere: document.getElementById('stop-box').checked,
            english: englishMode,
            ayahLayout: ayahLayout,
            theme: document.body.classList.contains('dark') ? 'dark' : 'light',
            css: {
                '--sz': getComputedStyle(document.documentElement).getPropertyValue('--sz'),
                '--lh': getComputedStyle(document.documentElement).getPropertyValue('--lh'),
                '--ws': getComputedStyle(document.documentElement).getPropertyValue('--ws'),
                '--max-w': getComputedStyle(document.documentElement).getPropertyValue('--max-w'),
                '--trans-sz': getComputedStyle(document.documentElement).getPropertyValue('--trans-sz'),
                '--trans-font': getComputedStyle(document.documentElement).getPropertyValue('--trans-font')
            }
        }));
    }

    async function changeSurah(id, skipOffsetReset) { if (playing && isContinuous()) stop(); state.surah = parseInt(id); if(englishMode) { fetchTranslation(state.surah).then(() => render()); fetchWordByWord(state.surah).then(() => render()); } if(!skipOffsetReset) state.offset = 1; document.getElementById('surah-select').value = state.surah; saveState(); if (openWord && openWord.s !== state.surah) closeWord(); await loadData(); render(); preloadTimings(); showAvailability(); }
    function navSurah(dir) { let next = state.surah + dir; if(next >= 1 && next <= 114) changeSurah(next); }
    function changeViewMode(mode) { const inp = document.getElementById('custom-chunk-input'); if (mode === 'custom') { inp.classList.add('show'); inp.focus(); } else { inp.classList.remove('show'); state.chunkSize = mode === 'all' ? 'all' : parseInt(mode); state.offset = 1; render(); } updateNavVisibility(); saveState(); }
    function setCustomChunk(val) { let n = parseInt(val); if (n && n > 0) { state.chunkSize = n; state.offset = 1; render(); updateNavVisibility(); saveState(); } }
    function updateNavVisibility() { const nav = document.getElementById('page-controls'); if(state.chunkSize === 'all') nav.classList.add('hidden'); else nav.classList.remove('hidden'); document.getElementById('stop-here').classList.toggle('hidden', !isContinuous()); }
    function changePage(dir) { if(state.chunkSize === 'all') return; const next = state.offset + (dir * state.chunkSize); if(next >= 1 && next <= state.data.verses.length) { state.offset = next; render(); saveState(); } }

    async function loadData() {
        document.getElementById('status').innerText = say('جاري التحميل...', 'Loading...');
        try { const wanted = state.surah; const get = () => fetch(`data/${wanted}.json?v=${new Date().getTime()}`);
            const res = await get().catch(() => new Promise(ok => setTimeout(ok, 800)).then(get)); // a first request can fail while the app is still starting
            if(!res.ok) throw new Error("File not found"); const data = await res.json(); data.id = wanted; state.data = data; setTitle(); document.getElementById('status').innerText = say('مستعد', 'Ready'); } catch(e) { state.data = null; setTitle(); document.getElementById('status').innerText = ''; document.getElementById('display').innerHTML = `<div style="color:var(--danger);text-align:center;font-family:var(--ui);line-height:1.8">${say('تعذر تحميل السورة. تحقق من الاتصال.', 'Could not load this surah. Check your connection.')}<br><button onclick="changeSurah(state.surah, true)">${say('إعادة المحاولة', 'Try again')}</button></div>`; }
    }

    function render() {
        if(!state.data) return;
        const div = document.getElementById('display'); let html = "";
        if (state.surah != 1 && state.surah != 9 && state.offset === 1) { 
            const bism = "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ"; 
            let bismTrans = '';
            if (translitMode) bismTrans += '<span class="verse-translit">Bismillahir Rahmanir Raheem</span>';
            if (englishMode) bismTrans += '<span class="verse-translation">In the name of Allah, the Entirely Merciful, the Especially Merciful.</span>';
            html += `<div id="basmala" onclick="tapAyah(event, 0)">${wrapWords(renderVerse(bism, 0, 0))}${bismTrans}</div>`; 
        }
        if (englishMode && ayahMap() === false) html += '<div class="trans-note" style="text-align:center">English is not available for this surah right now.</div>';
        let startIdx = state.offset - 1; 
        let endIdx = state.chunkSize === 'all' ? state.data.verses.length : Math.min(startIdx + state.chunkSize, state.data.verses.length); 
        const chunk = state.data.verses.slice(startIdx, endIdx);
        chunk.forEach((txt, i) => { 
            let n = startIdx + i + 1; 
            let isSaved = bookmarks.some(b => b.s === state.surah && b.v === n); 
            let starClass = isSaved ? 'bm-icon saved' : 'bm-icon';
            let transHtml = '';
            if (translitMode) {
                transHtml += `<span class="verse-translit">${transliterate(txt)}</span>`;
            }
            if (englishMode) {
                transHtml += englishFor(n);
            }
            html += `<div class="verse" id="v${n}" onclick="tapAyah(event, ${n})">${wrapWords(renderVerse(txt, state.surah, n))} <span class="ayah-end"><span class="num">${n}</span><span class="${starClass}" role="button" onclick="toggleBM(event, ${n})">${isSaved ? '★' : '☆'}</span></span>${transHtml}</div>`; 
        });
        div.classList.toggle('with-trans', englishMode || translitMode);
        div.classList.toggle('by-line', ayahLayout === 'line');
        div.innerHTML = html; 
        if (openWord) drawWord();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if(state.chunkSize !== 'all') document.getElementById('page-info').innerText = `${state.offset}-${endIdx}`; 
        document.getElementById('v_start').value = state.offset; 
        document.getElementById('v_end').value = endIdx;
    }

    async function runGlobalSearch() {
        const q = document.getElementById('search-input').value.trim(); const resDiv = document.getElementById('search-results'); const stat = document.getElementById('search-status');
        if(!q) return; resDiv.innerHTML = ""; stat.innerText = say('جاري تجهيز البحث...', 'Preparing the search...');
        if (!fullQuranCache) { try { fullQuranCache = []; const promises = []; for(let i=1; i<=114; i++) promises.push(fetch(`data/${i}.json?v=${new Date().getTime()}`).then(r => r.json())); fullQuranCache = await Promise.all(promises); } catch(e) { stat.innerText = say('تعذر تحميل البيانات.', 'Could not load the text.'); return; } }
        stat.innerText = say('جاري البحث...', 'Searching...'); let results = [];
        fullQuranCache.forEach((surahData, sIdx) => { surahData.verses.forEach((txt, vIdx) => { if (txt.includes(q)) { results.push({ s: sIdx + 1, v: vIdx + 1, name: surahData.name_en, txt: txt }); } }); });
        stat.innerText = say(`عدد النتائج: ${results.length}`, `Results: ${results.length}`);
        if (results.length === 0) resDiv.innerHTML = ''; else { resDiv.innerHTML = results.map(r => `<div class="pop-item" onclick="jumpTo(${r.s}, ${r.v}); togglePanel('search-panel')"><div style="min-width:0"><strong>${say(`${r.s}. ${surahNameAr(r.s)}`, `${r.s}. ${r.name}`)} (${r.v})</strong><span class="snip">${r.txt.substring(0, 60)}...</span></div></div>`).join(''); }
    }

    function toggleBM(e, v) { e.stopPropagation(); const existingIdx = bookmarks.findIndex(b => b.s === state.surah && b.v === v); if(existingIdx >= 0) bookmarks.splice(existingIdx, 1); else bookmarks.push({s: state.surah, v: v, name: state.data.name_en}); localStorage.setItem('warsh_bookmarks', JSON.stringify(bookmarks)); render(); renderBMList(); }
    function renderBMList() { const div = document.getElementById('bm-list'); if(bookmarks.length === 0) { div.innerHTML = say('لا توجد علامات مرجعية بعد.', 'No bookmarks yet.'); return; } div.innerHTML = bookmarks.map((b, i) => `<div class="pop-item" onclick="jumpTo(${b.s}, ${b.v})"><span>${b.s}. ${say(surahNameAr(b.s), b.name)} (${b.v})</span><span style="color:var(--danger)" onclick="removeBM(event, ${i})">✕</span></div>`).join(''); }
    function removeBM(e, i) { e.stopPropagation(); bookmarks.splice(i, 1); localStorage.setItem('warsh_bookmarks', JSON.stringify(bookmarks)); renderBMList(); render(); }
    async function jumpTo(s, v) { await changeSurah(s, true); if (state.chunkSize !== 'all') { const pageStart = Math.floor((v - 1) / state.chunkSize) * state.chunkSize + 1; state.offset = pageStart; } else { state.offset = v; } await render(); setTimeout(() => pick(v), 300); togglePanel('bm-panel'); }
    function pick(n) { document.getElementById('v_start').value = n; hl(n); if (contSeek && !isDevMode()) contSeek(n); }
    function hl(n) { document.querySelectorAll('.active').forEach(e=>e.classList.remove('active')); const el=document.getElementById('v'+n); if(el){el.classList.add('active'); el.scrollIntoView({behavior:'smooth', block:'center'});}}

    function togglePlay() {
    if (!document.fullscreenElement) { try { document.documentElement.requestFullscreen(); document.body.classList.add('is-fullscreen'); } catch (err) { console.log(err); } }
    if (!playing) { play(); } else { const btn = document.getElementById('play-btn'); if (!paused) { aud.pause(); paused = true; btn.innerText = "▶ استئناف"; btn.style.background = ""; } else { aud.play(); paused = false; btn.innerText = "⏸ إيقاف مؤقت"; btn.style.background = ""; } }
}

    // Al-Baqarah: this text has 286 entries (alif-lam-mim alone = 1). Abdul Basit has 285 files: his file 1 holds entries 1 and 2.
    // Al-Fatihah: this text has 8 entries (basmala = 1) but each reciter has 7 per-ayah files, split two ways.
    // Returns which file to play for entry a and which entries it covers, or null when there is no file.
    const MADANI_COUNT_FILES = ['warsh/warsh_Abdul_Basit_128kbps']; // Al-Fatihah file 1 is al-hamdu lillah
    function ayahAudio(reciter, a) {
        if (state.surah === 2 && state.data.verses.length === 286 && MADANI_COUNT_FILES.includes(reciter)) return a <= 2 ? { file: 1, covers: [1, 2] } : { file: a - 1, covers: [a] };
        if (state.surah !== 1 || state.data.verses.length !== 8) return { file: a, covers: [a] };
        if (MADANI_COUNT_FILES.includes(reciter)) return a === 1 ? null : { file: a - 1, covers: [a] };
        return a >= 7 ? { file: 7, covers: [7, 8] } : { file: a, covers: [a] }; // file 7 holds the last two
    }

        async function play() { 
    if (isContinuous()) return playContinuous();
    if(playing) return; playing=true; paused=false; stopReq=false; const btn = document.getElementById('play-btn'); const reciter = document.getElementById('reciter-select').value; const sId = String(state.surah).padStart(3,'0'); const st = document.getElementById('status'); btn.innerText = englishMode ? "⏸ Pause" : "⏸ إيقاف مؤقت"; btn.style.background = "";
    let loopMax = parseInt(document.getElementById('loop-count').value) || 0; let loopCurrent = 0; const surah = state.surah; let heard = false;
    while(true) { const start = parseInt(document.getElementById('v_start').value); const end = parseInt(document.getElementById('v_end').value); for(let a=start; a<=end; a++) { if(stopReq) break; const part = ayahAudio(reciter, a); if(!part) continue; hl(a); part.covers.forEach(n => { const el = document.getElementById('v' + n); if(el) el.classList.add('active'); }); const label = part.covers.join('-'); a = Math.max(...part.covers); st.innerText = englishMode ? `Playing Ayah ${label} / ${end}` : `تشغيل آية ${label} / ${end}`; aud.src = `https://everyayah.com/data/${reciter}/${sId}${String(part.file).padStart(3,'0')}.mp3`; try { await new Promise((resolve) => { stopRes = resolve; aud.onended = () => { heard = true; resolve(); }; aud.onerror = () => { console.error('Audio Err'); st.innerText = englishMode ? "Error: Audio not found" : "خطأ: الصوت غير موجود"; resolve(); }; aud.play().catch(resolve); }); } catch(e){} if(!stopReq) await new Promise(r=> { stopRes = r; setTimeout(r, 200); }); } 
        if(stopReq || !document.getElementById('loop-box').checked) break; loopCurrent++; if(loopMax > 0 && loopCurrent >= loopMax) break; st.innerText = englishMode ? "Looping..." : "جاري التكرار..."; await new Promise(r=> { stopRes = r; setTimeout(r, 500); }); } 
    playing=false; paused=false; btn.innerText = englishMode ? "▶ Play" : "▶ تشغيل"; btn.style.background = ""; st.innerText = englishMode ? "Ready" : "مستعد"; 
    // "heard": if no file could be played (offline), do not run through the surahs
    if (!stopReq && heard && !document.getElementById('loop-box').checked && parseInt(document.getElementById('v_end').value) === state.data.verses.length) playNextSurah(surah);
}
    // ===== CONTINUOUS LISTENING =====
    // Plays the reciter's original full-surah recording untouched (no per-ayah files, no added gaps).
    // Audio + ayah timings: https://mp3quran.net/ar/api  ("read" = recitation id, all Warsh 'an Nafi')
    const CONTINUOUS_SOURCES = {
        'warsh/warsh_ibrahim_aldosary_128kbps': { base: 'https://cdn.mp3quran.net/audio/ibrahim-dosari/r1/', read: 178 },
        'warsh/warsh_yassin_al_jazaery_64kbps': { base: 'https://cdn.mp3quran.net/audio/yassen-jazairi/r1/', read: 14 },
        'warsh/warsh_Abdul_Basit_128kbps': { base: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r2/', read: 52 },
        // Full-surah recordings only (no per-ayah files)
        'mp3quran/120': { base: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r3/', read: 120 },
        'mp3quran/80': { base: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/', read: 80 },
        'mp3quran/317': { base: 'https://cdn.mp3quran.net/audio/hicham-lharraz/r1/', read: 317, missing: [33] }, // no recording of Al-Ahzab
        'mp3quran/16': { base: 'https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/', read: 16 },
        'mp3quran/134': { base: 'https://cdn.mp3quran.net/audio/muhammad-saayed/r1/', read: 134 },
        'mp3quran/10920': { base: 'https://cdn.mp3quran.net/audio/abdelmoujib-benkirane/r1/', read: 10920 },
        'mp3quran/10926': { base: 'https://cdn.mp3quran.net/audio/mustapha-gharbi/r1/', read: 10926 }
    };
    const timingCache = {};
    let contSeek = null; // set while a continuous recitation is playing: jumps to an ayah

    function isContinuous() { return document.getElementById('listen-mode').value === 'continuous'; }

    function loadTimings(reciter, surah) {
        const src = CONTINUOUS_SOURCES[reciter];
        if (!src || !hasSurah(reciter, surah)) return Promise.resolve([]);
        const key = src.read + ':' + surah;
        if (!timingCache[key]) {
            timingCache[key] = fetch(`https://www.mp3quran.net/api/v3/ayat_timing?surah=${surah}&read=${src.read}`)
                .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
                .then(list => list.filter(t => t.ayah >= 1).sort((a, b) => a.ayah - b.ayah))
                .catch(() => { delete timingCache[key]; return []; });
        }
        return timingCache[key];
    }

    function preloadTimings() { if (isContinuous()) loadTimings(document.getElementById('reciter-select').value, state.surah); }

    // Only reciters on everyayah.com ("warsh/...") have per-ayah files, so the menu lists
    // just those in ayah-by-ayah mode and everyone in continuous mode.
    function reciterName(v) { return say(ALL_RECITERS.find(r => r.value === v).name, RECITER_EN[v]); }
    const ALL_RECITERS = [...document.getElementById('reciter-select').options].map(o => ({ value: o.value, name: o.text }));
    let continuousReciter = null; // full-surah reciter to return to after a spell in ayah-by-ayah mode
    function hasSurah(reciter, n) { const src = CONTINUOUS_SOURCES[reciter]; return !(src && src.missing && src.missing.includes(n)); }
    // Says so when the chosen reciter has no recording of this surah. Returns true if it can be played.
    function showAvailability() {
        const ok = hasSurah(document.getElementById('reciter-select').value, state.surah);
        if (!playing) document.getElementById('status').innerText = ok ? (englishMode ? 'Ready' : 'مستعد') : (englishMode ? 'This reciter has no recording of this surah' : 'هذه السورة غير متوفرة لهذا القارئ');
        return ok;
    }
    function hasAyahFiles(reciter) { return reciter.startsWith('warsh/'); }
    function fillReciters(wanted) {
        const list = ALL_RECITERS.filter(r => isContinuous() || hasAyahFiles(r.value));
        const select = document.getElementById('reciter-select');
        select.replaceChildren(...list.map(r => new Option(reciterName(r.value), r.value)));
        select.value = list.some(r => r.value === wanted) ? wanted : list[0].value;
    }
    function changeListenMode() {
        if (playing) stop();
        const current = document.getElementById('reciter-select').value;
        if (isContinuous()) { fillReciters(continuousReciter || current); continuousReciter = null; }
        else { if (!hasAyahFiles(current)) continuousReciter = current; fillReciters(current); }
        saveState(); preloadTimings(); showAvailability(); updateNavVisibility();
    }
    function changeReciter() { continuousReciter = null; if (playing && isContinuous()) stop(); saveState(); preloadTimings(); showAvailability(); }

    // Automatic next surah: called only when a surah has been played to its end
    let autoRun = 0;
    async function playNextSurah(finished) {
        if (!document.getElementById('auto-next').checked || state.surah !== finished) return;
        const run = ++autoRun, reciter = document.getElementById('reciter-select').value;
        let next = finished + 1;
        while (next <= 114 && !hasSurah(reciter, next)) next++;
        if (next > 114) return;
        await changeSurah(next);
        // Stop pressed, another surah chosen, or the text failed to load: do not start
        if (run !== autoRun || playing || state.surah !== next || !state.data || state.data.id !== next) return;
        play();
    }

    // Highlight the ayah being recited; turn the page when the recitation moves past it
    function followAyah(n) {
        const size = state.chunkSize;
        if (size !== 'all' && (n < state.offset || n >= state.offset + size)) {
            state.offset = Math.floor((n - 1) / size) * size + 1;
            render();
            saveState();
        }
        hl(n);
    }

    async function playContinuous() {
        if (playing || !state.data || !showAvailability()) return;
        playing = true; paused = false; stopReq = false;
        const btn = document.getElementById('play-btn');
        const st = document.getElementById('status');
        const looping = () => document.getElementById('loop-box').checked;
        const reciter = document.getElementById('reciter-select').value;
        const src = CONTINUOUS_SOURCES[reciter];
        const surah = state.surah, total = state.data.verses.length;
        const startOf = () => parseInt(document.getElementById('v_start').value) || 1;
        const endOf = () => parseInt(document.getElementById('v_end').value) || total;
        const loopMax = parseInt(document.getElementById('loop-count').value) || 0;
        const wait = ms => new Promise(r => { stopRes = r; setTimeout(r, ms); });
        let timings = null, shown = 0, passes = 0, error = '', watcher = null;
        // "Stop at the last ayah shown": cur is the ayah being recited, and the stop is the end of its group
        let cur = 1, stoppedHere = false;
        const stopping = () => state.chunkSize !== 'all' && document.getElementById('stop-box').checked;
        // Just before the next ayah begins, so the page never turns first (ayat 1 and 2 of Al-Baqarah count as one)
        const stopTime = n => { if (timings[n] && timings[n].joined) n++; return Math.min(timings[n - 1].end_time, timings[n] ? timings[n].start_time - 60 : Infinity); };
        const groupEnd = n => Math.min(Math.ceil(n / state.chunkSize) * state.chunkSize, total);

        btn.innerText = say("⏸ إيقاف مؤقت", "⏸ Pause");
        btn.style.background = "";
        st.innerText = say("جاري التحميل...", "Loading...");

        // Use timings only when they match this mushaf's ayah count, so a wrong ayah is never highlighted
        const ready = loadTimings(reciter, surah).then(list => {
            // Al-Fatihah: this text lists the basmala as entry 1, while the timings start at the ayah after it
            if (surah === 1 && list.length === total - 1) list = [{ start_time: 0, end_time: list[0].start_time, quiet: true }, ...list];
            // Al-Baqarah: entries 1 and 2 are one ayah in the timings, so they share its time and light up together
            if (surah === 2 && total === 286 && list.length === 285) list = [list[0], { ...list[0], joined: true }, ...list.slice(1)];
            if (list.length === total) timings = list;
            else if (stopping() && playing && !stopReq) st.innerText = say('التوقيت غير متاح: لا يمكن التوقف عند آخر آية معروضة', 'No timings: cannot stop at the last ayah shown');
        });
        // Starting at the beginning needs no timings; starting elsewhere does
        if (startOf() > 1) await Promise.race([ready, wait(8000)]);

        const seek = ms => {
            shown = 0;
            if (aud.readyState >= 1) { aud.onloadedmetadata = null; aud.currentTime = ms / 1000; }
            else aud.onloadedmetadata = () => { aud.onloadedmetadata = null; aud.currentTime = ms / 1000; };
        };
        contSeek = n => { if (timings) { cur = n; seek(timings[n - 1].start_time); } };

        if (!stopReq) aud.src = `${src.base}${String(surah).padStart(3, '0')}.mp3`;
        while (!stopReq) {
            await new Promise(resolve => {
                stopRes = resolve;
                aud.onended = resolve;
                aud.onerror = () => { error = say("خطأ: تعذر تحميل التلاوة", "Error: could not load the recitation"); resolve(); };
                const from = startOf();
                // From ayah 1, start at 0 so the reciter's own opening is heard as recorded
                cur = from > 1 && !timings ? 1 : from;
                seek(from > 1 && timings ? timings[from - 1].start_time : 0);
                st.innerText = from > 1 && !timings ? say("التوقيت غير متاح: التشغيل من أول السورة", "No timings: playing from the start of the surah") : say("تلاوة متواصلة", "Continuous recitation");
                aud.play().catch(e => { if (e.name !== 'AbortError') { error = error || say("اضغط تشغيل مرة أخرى", "Press Play again"); resolve(); } });
                clearInterval(watcher);
                const tick = () => {
                    if (!timings || aud.seeking || aud.paused || aud.readyState < 2) return;
                    const now = aud.currentTime * 1000;
                    const end = endOf();
                    if (looping() && end < total && now >= stopTime(end)) { aud.pause(); resolve(); return; }
                    if (stopping() && now >= stopTime(groupEnd(cur))) { stoppedHere = true; aud.pause(); resolve(); return; }
                    let n = 0;
                    while (n < total && timings[n].start_time <= now + 20) n++;
                    if (n && n !== shown && !timings[n - 1].quiet) { shown = cur = n; followAyah(n); if (timings[n - 1].joined) { const el = document.getElementById('v' + (n - 1)); if (el) el.classList.add('active'); } st.innerText = say(`تلاوة متواصلة: آية ${n} / ${total}`, `Continuous: Ayah ${n} / ${total}`); }
                };
                watcher = setInterval(tick, 50);
                aud.ontimeupdate = tick; // keeps working when the phone slows timers down in the background
            });
            clearInterval(watcher);
            aud.ontimeupdate = null;
            if (stopReq || error || !looping()) break;
            passes++;
            if (loopMax > 0 && passes >= loopMax) break;
            st.innerText = say("جاري التكرار...", "Looping...");
            await wait(500);
        }
        contSeek = null;
        aud.onloadedmetadata = null;
        aud.pause();
        playing = false; paused = false;
        btn.innerText = say("▶ تشغيل", "▶ Play");
        btn.style.background = "";
        st.innerText = error || say("مستعد", "Ready");
        if (!stopReq && !error && !looping() && !stoppedHere && !stopping()) playNextSurah(surah);
    }

    function stop() { autoRun++; stopReq = true; aud.pause(); if (stopRes) stopRes(); playing = false; paused = false; const btn = document.getElementById('play-btn'); btn.innerText = englishMode ? "▶ Play" : "▶ تشغيل"; btn.style.background = ""; document.getElementById('status').innerText = englishMode ? "Ready" : "مستعد";}
    function togglePanel(id) { 
        document.querySelectorAll('.popover').forEach(p => { if(p.id !== id) p.classList.remove('show'); }); 
        if (id === 'legend-panel') renderLegend();
        if (id === 'typo-panel') { closeWord(); syncDisplay(); }
        document.getElementById('popover-backdrop').classList.toggle('clear', id === 'typo-panel');
        const panel = document.getElementById(id);
        panel.classList.toggle('show');
        const backdrop = document.getElementById('popover-backdrop');
        if (panel.classList.contains('show')) { backdrop.classList.add('show'); } else { backdrop.classList.remove('show'); }
    }
    function closeAllPanels() {
        document.querySelectorAll('.popover').forEach(p => p.classList.remove('show'));
        document.getElementById('popover-backdrop').classList.remove('show');
    }
    function toggleTheme() { document.body.classList.toggle('dark'); saveState(); }
    function toggleFullScreen() { if (!document.fullscreenElement) { document.documentElement.requestFullscreen(); document.body.classList.add('is-fullscreen'); } else { if (document.exitFullscreen) document.exitFullscreen(); document.body.classList.remove('is-fullscreen'); } }
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { document.body.classList.remove('is-fullscreen'); } else { document.body.classList.add('is-fullscreen'); } });
    function updateSetting(prop, val) { document.documentElement.style.setProperty('--'+prop, val); saveState(); }

    // 'flow': ayat follow each other as in a printed mushaf. 'line': every ayah starts on a new line
    let ayahLayout = 'flow';
    function setAyahLayout(v) {
        ayahLayout = v === 'line' ? 'line' : 'flow';
        document.getElementById('set-flow').value = ayahLayout;
        document.getElementById('display').classList.toggle('by-line', ayahLayout === 'line');
        saveState();
    }

    // Display settings. unit: added for CSS, def: starting value
    const DISPLAY = { sz: { unit: 'px', def: 32 }, lh: { unit: '', def: 2.8 }, ws: { unit: 'px', def: 0 }, 'max-w': { unit: 'px', def: 800 }, 'trans-sz': { unit: 'px', def: 16 }, menu: { unit: '%', def: 100 } };
    function changeSetting(k, value) {
        const el = document.getElementById('set-' + k), v = Math.min(+el.max, Math.max(+el.min, +(+value).toFixed(1)));
        if (k === 'menu') { menuFsOffset = v / 100 - 1; document.documentElement.style.setProperty('--menu-fs-offset', menuFsOffset + 'rem'); localStorage.setItem('menu_fs_offset', menuFsOffset); }
        else updateSetting(k, v + DISPLAY[k].unit);
        el.value = v;
        document.getElementById('out-' + k).textContent = v + DISPLAY[k].unit;
    }
    function stepSetting(k, dir) { const el = document.getElementById('set-' + k); changeSetting(k, +el.value + dir * +el.step); }
    // Shows what is really in use, including settings saved on an earlier visit
    function syncDisplay() {
        const css = getComputedStyle(document.documentElement);
        for (const k in DISPLAY) {
            const saved = k === 'menu' ? Math.round((1 + menuFsOffset) * 100) : parseFloat(css.getPropertyValue('--' + k)), v = Number.isFinite(saved) ? saved : DISPLAY[k].def;
            document.getElementById('set-' + k).value = v;
            document.getElementById('out-' + k).textContent = document.getElementById('set-' + k).value + DISPLAY[k].unit;
        }
        const layout = document.getElementById('set-flow'), translated = englishMode || translitMode;
        layout.disabled = translated;
        layout.value = translated ? 'line' : ayahLayout;
        const font = css.getPropertyValue('--trans-font').trim(), select = document.getElementById('set-trans-font');
        select.value = [...select.options].some(o => o.value === font) ? font : select.options[0].value;
        document.getElementById('typo-panel').classList.toggle('trans', englishMode || translitMode);
    }
    function resetDisplay() {
        for (const k in DISPLAY) changeSetting(k, DISPLAY[k].def);
        updateSetting('trans-font', document.getElementById('set-trans-font').options[0].value);
        setAyahLayout('flow');
        syncDisplay();
    }
    // Removes the downloaded copies of the app, text and audio. Bookmarks, settings and colors stay.
    async function clearSavedFiles() {
        if (!confirm(say('سيتم حذف الملفات المحفوظة للاستخدام دون اتصال، ثم إعادة التحميل. العلامات والإعدادات لن تتغير.', 'This deletes files saved for offline use, then reloads. Bookmarks and settings stay.'))) return;
        if (window.caches) for (const k of await caches.keys()) await caches.delete(k);
        location.reload();
    }

    function toggleMobileMenu() {
        document.getElementById('mobile-menu').classList.toggle('show');
        document.getElementById('mobile-menu-overlay').classList.toggle('show');
    }

    function toggleControlsPanel() {
        const ctrl = document.getElementById('controls');
        const btn = document.getElementById('controls-toggle');
        ctrl.classList.toggle('collapsed');
        document.body.classList.toggle('controls-hidden');
        btn.textContent = ctrl.classList.contains('collapsed') ? '▲' : '▼';
    }
    async function loadConfigFromServer() { try { const res = await fetch('tajweed-config.json?t=' + Date.now()); if (res.ok) { const config = await res.json(); setConfig(config); console.log('Loaded config from server'); injectDynamicCSS(); if (state.data) render(); updateOverrideCount(); } } catch(e) { console.log('No server config, using localStorage'); } }

    // Keep room under the text for the control panel, whatever its height
    new ResizeObserver(() => { const h = document.getElementById('controls').offsetHeight; if (h) document.documentElement.style.setProperty('--ctl-h', h + 'px'); }).observe(document.getElementById('controls'));
    fillReciters();
    try { init(); } catch (e) {
        console.error('Startup problem:', e);
        try { updateUILanguage(); } catch (e2) { console.error(e2); }
        changeSurah(state.surah >= 1 && state.surah <= 114 ? state.surah : 1);
    }
    loadConfigFromServer();
    
// OVERRIDES TO FIX FULLSCREEN & BLACK SCREEN BUG
const originalTogglePlay = window.togglePlay || async function() {};
window.togglePlay = async function() {
    if (!playing && !showAvailability()) return;
    document.body.classList.add('is-fullscreen');
    if (!document.fullscreenElement && !document.webkitFullscreenElement) { try { if (document.documentElement.requestFullscreen) { await document.documentElement.requestFullscreen().catch(()=>{}); } else if (document.documentElement.webkitRequestFullscreen) { await document.documentElement.webkitRequestFullscreen(); } } catch (e) { console.warn("Fullscreen blocked", e); } }
    if (!playing) { play(); } else { const btn = document.getElementById('play-btn'); if (!paused) { aud.pause(); paused = true; btn.innerText = englishMode ? "▶ Resume" : "▶ استئناف"; btn.style.background = ""; } else { aud.play(); paused = false; btn.innerText = englishMode ? "⏸ Pause" : "⏸ إيقاف مؤقت"; btn.style.background = ""; } }
};


    </script>
</body>
</html>
