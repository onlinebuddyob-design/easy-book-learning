(function () {
  const STORAGE_KEY = "ebl_atbs3e_state_v1";
  const DATA = window.ATBS_DATA;

  const defaultState = {
    theme: "night",
    fontSize: 16,
    xp: 0,
    streakDays: 1,
    lastVisitDate: new Date().toISOString().slice(0, 10),
    activeView: "chapter", // chapter | weak | boss | roadmap
    activeChapterId: 2,
    activeTab: "notes", // notes | game | code | cards
    completedChapters: [],
    solvedQuestions: {}, // key: "chId-qIdx" -> true
    solvedMissions: {}, // key: chId -> true
    savedCode: {}, // key: chId -> string
    weakQueue: [],
    bossBestScore: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  let serverOnline = false;
  let pyodideInstance = null;
  let pyodideLoadingPromise = null;

  function openMobileDrawer() {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("drawer-backdrop");
    if (sb) sb.classList.add("open");
    if (bd) bd.classList.add("open");
  }

  function closeMobileDrawer() {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("drawer-backdrop");
    if (sb) sb.classList.remove("open");
    if (bd) bd.classList.remove("open");
  }

  async function ensurePyodide(statusCb) {
    if (pyodideInstance) return pyodideInstance;
    if (!pyodideLoadingPromise) {
      pyodideLoadingPromise = (async () => {
        if (statusCb) statusCb("Loading Python engine in browser (first run ~3-5s)...");
        if (!window.loadPyodide) {
          await new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js";
            s.onload = resolve;
            s.onerror = () => reject(new Error("Pyodide CDN load failed (check internet)."));
            document.head.appendChild(s);
          });
        }
        const py = await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/"
        });
        pyodideInstance = py;
        return py;
      })();
    }
    return pyodideLoadingPromise;
  }

  async function runInPyodide(code, missionId, statusCb) {
    try {
      const py = await ensurePyodide(statusCb);
      const testsMap = window.ATBS_MISSION_TESTS || {};
      let fullCode = code;
      if (missionId !== undefined && missionId !== null) {
        if (!testsMap[missionId]) {
          return { ok: false, stdout: "", stderr: "Mission test not found." };
        }
        fullCode = `${code}\n\n# --- Auto Test Suite ---\n${testsMap[missionId]}`;
      }
      if (fullCode.includes("sqlite3")) {
        if (statusCb) statusCb("Loading sqlite3 module...");
        await py.loadPackage("sqlite3");
      }
      py.globals.set("_USER_CODE_", fullCode);
      const outJson = await py.runPythonAsync(`
import io, sys, traceback, json as _json
_buf_out = io.StringIO()
_buf_err = io.StringIO()
_old_out, _old_err = sys.stdout, sys.stderr
sys.stdout, sys.stderr = _buf_out, _buf_err
_ok = True
try:
    exec(compile(_USER_CODE_, "<arena>", "exec"), {})
except Exception:
    _ok = False
    traceback.print_exc(file=_buf_err)
finally:
    sys.stdout, sys.stderr = _old_out, _old_err
_json.dumps({"ok": _ok, "stdout": _buf_out.getvalue().strip(), "stderr": _buf_err.getvalue().strip()})
`);
      return JSON.parse(outJson);
    } catch (err) {
      return { ok: false, stdout: "", stderr: String(err && err.message ? err.message : err) };
    }
  }

  async function checkServerHealth() {
    const isLocalHost =
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost";
    if (!window.location.protocol.startsWith("http") || !isLocalHost) {
      serverOnline = false;
      return;
    }
    try {
      const res = await fetch("/api/health");
      const ct = res.headers.get("content-type") || "";
      serverOnline = res.ok && ct.includes("application/json");
    } catch {
      serverOnline = false;
    }
  }

  function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastVisitDate !== today) {
      const prev = new Date(state.lastVisitDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      state.streakDays = diffDays === 1 ? state.streakDays + 1 : 1;
      state.lastVisitDate = today;
      saveState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderHud();
    renderSidebar();
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(text) {
    return esc(text)
      .split(/(`[^`]+`)/g)
      .map((part) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return `<span class="inline-code">${part.slice(1, -1)}</span>`;
        }
        return part
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(/\*([^*]+)\*/g, "<em>$1</em>");
      })
      .join("");
  }

  function getRank(xp) {
    if (xp >= 4500) return "ATBS 3rd Ed Grandmaster";
    if (xp >= 3000) return "Automation Wizard";
    if (xp >= 1800) return "Data & Web Ninja";
    if (xp >= 1000) return "Bug Slayer";
    if (xp >= 500) return "Function Architect";
    if (xp >= 250) return "Loop Striker";
    if (xp >= 100) return "Logic Ninja";
    return "Starter";
  }

  function applyThemeAndFont() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.style.fontSize = `${state.fontSize}px`;
    const metaColors = { night: "#15181C", sepia: "#F2EBDD", moss: "#151B18" };
    const metaEl = document.querySelector('meta[name="theme-color"]');
    if (metaEl) metaEl.setAttribute("content", metaColors[state.theme] || "#15181C");
    ["night", "sepia", "moss"].forEach((t) => {
      const btn = document.getElementById(`theme-${t}`);
      if (btn) btn.classList.toggle("active", state.theme === t);
    });
    document.querySelectorAll("[data-mtheme]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-mtheme") === state.theme);
    });
    const cycleBtn = document.getElementById("mobile-theme-cycle");
    if (cycleBtn) {
      cycleBtn.textContent = state.theme === "night" ? "Night" : state.theme === "sepia" ? "Sepia" : "Moss";
    }
  }

  function renderHud() {
    document.getElementById("hud-rank").textContent = `Rank: ${getRank(state.xp)}`;
    document.getElementById("hud-xp").textContent = `${state.xp} XP`;
    document.getElementById("hud-streak").textContent = `Streak: ${state.streakDays}d`;
    const doneCount = state.completedChapters.length;
    const totalReady = DATA.chapters.length;
    document.getElementById("hud-done").textContent = `${doneCount} / ${totalReady} Ready Ch`;
    const mSum = document.getElementById("mobile-hud-summary");
    if (mSum) mSum.textContent = `${getRank(state.xp)} • Streak: ${state.streakDays}d • ${doneCount}/${totalReady} Ch`;
    const pct = Math.round((doneCount / totalReady) * 100);
    document.getElementById("lvl1-pct").textContent = `${pct}%`;
    document.getElementById("lvl1-bar").style.width = `${pct}%`;
    document.getElementById("weak-count").textContent = String(state.weakQueue.length);
  }

  function renderSidebar() {
    const nav = document.getElementById("chapter-nav");
    nav.innerHTML = "";
    DATA.chapters.forEach((ch) => {
      const isDone = state.completedChapters.includes(ch.id);
      const isActive = state.activeView === "chapter" && state.activeChapterId === ch.id;
      const btn = document.createElement("button");
      btn.className = `nav-item ${isActive ? "active" : ""} ${isDone ? "done" : ""}`;
      const shortTitle = ch.id === 25
        ? "App A: Pip & Packages"
        : `Ch ${ch.id}: ${ch.title.replace(/^Ch \d+:\s*/, "").split("—")[0].split("(")[0].trim()}`;
      btn.innerHTML = `
        <span>${esc(shortTitle)}</span>
        <span class="nav-tag">${isDone ? "Done" : `${ch.games.length} Qs`}</span>
      `;
      btn.onclick = () => {
        state.activeView = "chapter";
        state.activeChapterId = ch.id;
        quizIndex = 0;
        quizAnswered = false;
        blockState = null;
        closeMobileDrawer();
        saveState();
        renderMain();
      };
      nav.appendChild(btn);
    });

    document.getElementById("btn-weak-mode").classList.toggle("active", state.activeView === "weak");
    document.getElementById("btn-boss-exam").classList.toggle("active", state.activeView === "boss");
    document.getElementById("btn-roadmap").classList.toggle("active", state.activeView === "roadmap");
  }

  // Runtime quiz & puzzle state
  let quizIndex = 0;
  let quizAnswered = false;
  let blockState = null; // { key, pool: [{id, text}], picked: [{id, text}] }
  let cardIndex = 0;
  let cardFlipped = false;
  let bossIndex = 0;
  let bossScore = 0;
  let bossAnswered = false;
  let bossFinished = false;
  let bossMistakes = [];

  function initBlockPuzzle(key, blocks) {
    if (blockState && blockState.key === key) return blockState;
    const indexed = blocks.map((text, idx) => ({ id: idx, text }));
    // Deterministic-friendly shuffle that guarantees it's not already in exact order when length > 1
    const shuffled = [...indexed];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = (i * 7 + 1) % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    if (shuffled.length > 1 && shuffled.every((x, i) => x.id === i)) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    blockState = { key, pool: shuffled, picked: [] };
    return blockState;
  }

  function renderMain() {
    const main = document.getElementById("main-view");
    if (state.activeView === "roadmap") return renderRoadmap(main);
    if (state.activeView === "weak") return renderWeakMode(main);
    if (state.activeView === "boss") return renderBossExam(main);
    return renderChapter(main);
  }

  function renderChapter(main) {
    const ch = DATA.chapters.find((c) => c.id === state.activeChapterId) || DATA.chapters[0];
    const isDone = state.completedChapters.includes(ch.id);
    const missionDone = Boolean(state.solvedMissions[ch.id]);
    const originalBookUrl = ch.id === 25
      ? "https://automatetheboringstuff.com/3e/appendixa.html"
      : `https://automatetheboringstuff.com/3e/chapter${ch.id}.html`;

    let html = `
      <div class="chapter-header">
        <div>
          <h2>${esc(ch.title)}</h2>
          <div class="meta-row">
            <span>Badge: <strong>${esc(ch.badge)}</strong></span>
            <span>• Time: ${esc(ch.estTime)}</span>
            <span>• Reward: +${ch.xpReward} XP</span>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <a class="btn" href="${originalBookUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
            Original Book Ch ↗
          </a>
          <button class="btn ${isDone ? "active" : "primary"}" id="toggle-complete-btn">
            ${isDone ? "Completed ✓" : "Mark Chapter Complete"}
          </button>
        </div>
      </div>

      <div class="tabs">
        <button class="btn ${state.activeTab === "notes" ? "active" : ""}" data-tab="notes">Hinglish Notes</button>
        <button class="btn ${state.activeTab === "game" ? "active" : ""}" data-tab="game">Play Game (${ch.games.length} Qs)</button>
        <button class="btn ${state.activeTab === "code" ? "active" : ""}" data-tab="code">Code &amp; Run ${missionDone ? "✓" : ""}</button>
        <button class="btn ${state.activeTab === "cards" ? "active" : ""}" data-tab="cards">Flashcards (${ch.flashcards.length})</button>
      </div>
    `;

    if (state.activeTab === "notes") {
      html += `
        <div class="card analogy">
          <h3>${esc(ch.analogy.title)}</h3>
          <p style="margin:0;">${formatInlineCode(ch.analogy.text)}</p>
        </div>
      `;

      ch.concepts.forEach((sec) => {
        html += `
          <div class="card">
            <h3>${esc(sec.heading)}</h3>
            <ul>
              ${sec.points.map((p) => `<li>${formatInlineCode(p)}</li>`).join("")}
            </ul>
            ${sec.code ? `<pre><code>${esc(sec.code)}</code></pre>` : ""}
          </div>
        `;
      });

      html += `
        <div class="card trap">
          <h3>Yahan Sab Atakte Hain (Trap Alerts)</h3>
          ${ch.traps.map((t) => `<div class="trap-item">${formatInlineCode(t)}</div>`).join("")}
        </div>
        <div class="card">
          <h3>Book Practice Q&amp;A (Hinglish Summary)</h3>
          ${ch.practiceQA.map((item) => `
            <div class="qa-item">
              <strong>Q: ${formatInlineCode(item.q)}</strong>
              <div>A: ${formatInlineCode(item.a)}</div>
            </div>
          `).join("")}
        </div>
        <div class="row-actions">
          <button class="btn primary" id="go-play-btn">Ab Game Khelo (+XP) →</button>
          <button class="btn" id="go-code-btn">Live Code &amp; Run Try Karo →</button>
        </div>
        <div class="row-actions" style="justify-content:space-between; border-top:1px solid var(--border); padding-top:14px;">
          <button class="btn" id="prev-ch-btn" ${ch.id === 0 ? "disabled" : ""}>← Prev Ch</button>
          <button class="btn" id="next-ch-btn" ${ch.id >= DATA.chapters.length - 1 ? "disabled" : ""}>Next Ch →</button>
        </div>
      `;
    } else if (state.activeTab === "game") {
      if (quizIndex >= ch.games.length) quizIndex = 0;
      const q = ch.games[quizIndex];
      const qKey = `${ch.id}-${quizIndex}`;
      const alreadySolved = Boolean(state.solvedQuestions[qKey]);
      const typeLabel =
        q.type === "bug"
          ? "Bug Hunter"
          : q.type === "fill"
          ? "Logic Builder"
          : q.type === "blocks"
          ? "Code Blocks Puzzle"
          : "Output Predictor";

      if (q.type === "blocks") {
        const bs = initBlockPuzzle(qKey, q.blocks);
        html += `
          <div class="game-box">
            <div class="game-header">
              <span class="badge-type">${typeLabel}</span>
              <span style="color:var(--muted); font-size:0.86rem;">Question ${quizIndex + 1} of ${ch.games.length} ${alreadySolved ? "• Solved ✓" : ""}</span>
            </div>
            <h3 style="margin-top:0;">${formatInlineCode(q.prompt)}</h3>

            <div style="font-size:0.82rem; color:var(--muted); margin-bottom:6px;">Aapka Program Order (click to remove):</div>
            <div class="blocks-zone" id="picked-zone">
              ${bs.picked.length ? bs.picked.map((b, i) => `<button class="block-chip picked" data-unpick="${i}">${esc(b.text)}</button>`).join("") : `<span style="color:var(--muted); font-size:0.86rem;">Niche wale blocks par click karke sahi sequence me jodo...</span>`}
            </div>

            <div style="font-size:0.82rem; color:var(--muted); margin-bottom:6px;">Available Blocks (click to add):</div>
            <div id="pool-zone">
              ${bs.pool.map((b, i) => `<button class="block-chip" data-pick="${i}">${esc(b.text)}</button>`).join("")}
            </div>

            <div id="quiz-feedback"></div>
            <div class="row-actions">
              <button class="btn primary" id="check-blocks-btn" ${bs.pool.length > 0 ? "disabled" : ""}>Check Order (+25 XP)</button>
              <button class="btn" id="reset-blocks-btn">Reset Blocks</button>
              <button class="btn" id="prev-q-btn">← Prev</button>
              <button class="btn" id="next-q-btn">Next Question →</button>
            </div>
          </div>
        `;
      } else {
        html += `
          <div class="game-box">
            <div class="game-header">
              <span class="badge-type">${typeLabel}</span>
              <span style="color:var(--muted); font-size:0.86rem;">Question ${quizIndex + 1} of ${ch.games.length} ${alreadySolved ? "• Solved ✓" : ""}</span>
            </div>
            <h3 style="margin-top:0;">${formatInlineCode(q.prompt)}</h3>
            ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}
            <div class="options-grid" id="quiz-options">
              ${q.options.map((opt, idx) => `<button class="option-btn" data-opt="${idx}">${formatInlineCode(opt)}</button>`).join("")}
            </div>
            <div id="quiz-feedback"></div>
            <div class="row-actions">
              <button class="btn" id="prev-q-btn">← Prev</button>
              <button class="btn primary" id="next-q-btn">Next Question →</button>
            </div>
          </div>
        `;
      }
    } else if (state.activeTab === "code") {
      const lab = ch.codeLab;
      const currentCode = state.savedCode[ch.id] !== undefined ? state.savedCode[ch.id] : lab.starterCode;
      html += `
        <div class="card lab">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <h3 style="margin:0;">${esc(lab.title)}</h3>
            <span class="pill rank">${serverOnline ? "Python Engine: Local PC ✓" : "Python Engine: Browser (Mobile Ready) ✓"}</span>
          </div>
          <p style="margin:10px 0 0; white-space:pre-line;">${formatInlineCode(lab.desc)}</p>
        </div>

        <div class="game-box">
          <div class="sym-toolbar" aria-label="Quick Python Symbols">
            <button type="button" class="sym-btn" data-ins="    ">⇥ Indent</button>
            <button type="button" class="sym-btn" data-ins=":">:</button>
            <button type="button" class="sym-btn" data-ins="()">()</button>
            <button type="button" class="sym-btn" data-ins="''">''</button>
            <button type="button" class="sym-btn" data-ins=" = ">=</button>
            <button type="button" class="sym-btn" data-ins="return ">return</button>
            <button type="button" class="sym-btn" data-ins="print()">print()</button>
          </div>
          <textarea class="code-editor" id="code-editor" spellcheck="false">${esc(currentCode)}</textarea>
          <div class="row-actions">
            <button class="btn primary" id="run-code-btn">▶ Run Code</button>
            ${lab.hasMissionTest ? `<button class="btn active" id="check-mission-btn">✅ Check Mission (+100 XP)</button>` : ""}
            <button class="btn" id="hint-code-btn">💡 Hint</button>
            <button class="btn" id="sol-code-btn">👀 Solution</button>
            <button class="btn ghost" id="reset-code-btn">↺ Reset</button>
          </div>
          <div id="code-output"></div>
        </div>
      `;
    } else if (state.activeTab === "cards") {
      if (cardIndex >= ch.flashcards.length) cardIndex = 0;
      const card = ch.flashcards[cardIndex];
      html += `
        <div class="flashcard" id="flashcard-box">
          <div style="font-size:0.8rem; color:var(--muted); margin-bottom:10px;">
            Card ${cardIndex + 1} / ${ch.flashcards.length} • ${cardFlipped ? "Answer (Hinglish)" : "Sawaal (Click to Flip)"}
          </div>
          <div style="font-size:1.15rem; max-width:650px;">
            ${formatInlineCode(cardFlipped ? card.back : card.front)}
          </div>
          <div class="flashcard-hint">Click karo flip karne ke liye</div>
        </div>
        <div class="row-actions">
          <button class="btn" id="prev-card-btn">← Prev Card</button>
          <button class="btn primary" id="next-card-btn">Next Card →</button>
        </div>
      `;
    }

    main.innerHTML = html;

    // Common chapter binds
    document.getElementById("toggle-complete-btn").onclick = () => {
      if (state.completedChapters.includes(ch.id)) {
        state.completedChapters = state.completedChapters.filter((x) => x !== ch.id);
      } else {
        state.completedChapters.push(ch.id);
        state.xp += ch.xpReward;
      }
      saveState();
      renderMain();
    };

    main.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.onclick = () => {
        state.activeTab = btn.getAttribute("data-tab");
        quizIndex = 0;
        quizAnswered = false;
        blockState = null;
        cardIndex = 0;
        cardFlipped = false;
        saveState();
        renderMain();
      };
    });

    const goPlay = document.getElementById("go-play-btn");
    if (goPlay) {
      goPlay.onclick = () => {
        state.activeTab = "game";
        quizIndex = 0;
        quizAnswered = false;
        blockState = null;
        saveState();
        renderMain();
      };
    }

    const goCode = document.getElementById("go-code-btn");
    if (goCode) {
      goCode.onclick = () => {
        state.activeTab = "code";
        saveState();
        renderMain();
      };
    }

    const prevCh = document.getElementById("prev-ch-btn");
    if (prevCh) {
      prevCh.onclick = () => {
        if (ch.id > 0) {
          state.activeChapterId = ch.id - 1;
          saveState();
          renderMain();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    }

    const nextCh = document.getElementById("next-ch-btn");
    if (nextCh) {
      nextCh.onclick = () => {
        if (ch.id < DATA.chapters.length - 1) {
          state.activeChapterId = ch.id + 1;
          saveState();
          renderMain();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    }

    if (state.activeTab === "game") {
      const q = ch.games[quizIndex];
      const qKey = `${ch.id}-${quizIndex}`;

      if (q.type === "blocks") {
        const bs = blockState;
        main.querySelectorAll("[data-pick]").forEach((b) => {
          b.onclick = () => {
            const idx = Number(b.getAttribute("data-pick"));
            const [moved] = bs.pool.splice(idx, 1);
            bs.picked.push(moved);
            renderMain();
          };
        });
        main.querySelectorAll("[data-unpick]").forEach((b) => {
          b.onclick = () => {
            const idx = Number(b.getAttribute("data-unpick"));
            const [moved] = bs.picked.splice(idx, 1);
            bs.pool.push(moved);
            renderMain();
          };
        });
        document.getElementById("reset-blocks-btn").onclick = () => {
          blockState = null;
          renderMain();
        };
        document.getElementById("check-blocks-btn").onclick = () => {
          const isRight = bs.picked.every((item, idx) => item.id === idx);
          if (isRight) {
            if (!state.solvedQuestions[qKey]) {
              state.solvedQuestions[qKey] = true;
              state.xp += 25;
            }
            state.weakQueue = state.weakQueue.filter((w) => !(w.chId === ch.id && w.qIdx === quizIndex));
          } else {
            const exists = state.weakQueue.some((w) => w.chId === ch.id && w.qIdx === quizIndex);
            if (!exists) state.weakQueue.push({ chId: ch.id, qIdx: quizIndex });
          }
          saveState();
          document.getElementById("quiz-feedback").innerHTML = `
            <div class="feedback-box">
              <strong style="color:${isRight ? "var(--accent)" : "var(--danger)"};">
                ${isRight ? "Perfect Order! (+25 XP)" : "Order galat hai — Reset karke phir try karo!"}
              </strong>
              <p style="margin:6px 0 0;">${formatInlineCode(q.explain)}</p>
            </div>
          `;
        };
      } else {
        const optBtns = main.querySelectorAll(".option-btn");
        optBtns.forEach((btn) => {
          btn.onclick = () => {
            if (quizAnswered) return;
            quizAnswered = true;
            const picked = Number(btn.getAttribute("data-opt"));
            const isRight = picked === q.answer;
            optBtns.forEach((b, idx) => {
              b.disabled = true;
              if (idx === q.answer) b.classList.add("correct");
              else if (idx === picked && !isRight) b.classList.add("wrong");
            });

            if (isRight) {
              if (!state.solvedQuestions[qKey]) {
                state.solvedQuestions[qKey] = true;
                state.xp += 25;
              }
              state.weakQueue = state.weakQueue.filter((w) => !(w.chId === ch.id && w.qIdx === quizIndex));
            } else {
              const exists = state.weakQueue.some((w) => w.chId === ch.id && w.qIdx === quizIndex);
              if (!exists) state.weakQueue.push({ chId: ch.id, qIdx: quizIndex });
            }
            saveState();

            document.getElementById("quiz-feedback").innerHTML = `
              <div class="feedback-box">
                <strong style="color:${isRight ? "var(--accent)" : "var(--danger)"};">
                  ${isRight ? "Sahi Jawab! (+25 XP)" : "Galat Hua — Weak-Spot Queue me add ho gaya!"}
                </strong>
                <p style="margin:6px 0 0;">${formatInlineCode(q.explain)}</p>
              </div>
            `;
          };
        });
      }

      document.getElementById("prev-q-btn").onclick = () => {
        quizIndex = (quizIndex - 1 + ch.games.length) % ch.games.length;
        quizAnswered = false;
        blockState = null;
        renderMain();
      };
      document.getElementById("next-q-btn").onclick = () => {
        quizIndex = (quizIndex + 1) % ch.games.length;
        quizAnswered = false;
        blockState = null;
        renderMain();
      };
    }

    if (state.activeTab === "code") {
      const editor = document.getElementById("code-editor");
      const outBox = document.getElementById("code-output");
      const lab = ch.codeLab;

      editor.addEventListener("input", () => {
        state.savedCode[ch.id] = editor.value;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      });

      editor.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 4;
          state.savedCode[ch.id] = editor.value;
        }
      });

      main.querySelectorAll("[data-ins]").forEach((symBtn) => {
        symBtn.onclick = () => {
          const ins = symBtn.getAttribute("data-ins");
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.value = editor.value.substring(0, start) + ins + editor.value.substring(end);
          const cursorOffset = ins === "()" || ins === "''" ? 1 : ins === "print()" ? 6 : ins.length;
          editor.selectionStart = editor.selectionEnd = start + cursorOffset;
          editor.focus();
          state.savedCode[ch.id] = editor.value;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        };
      });

      async function executeCode(endpoint, payload) {
        if (!serverOnline) {
          outBox.innerHTML = `<div class="console-box">Running Python in browser...</div>`;
          return await runInPyodide(
            payload.code,
            endpoint === "/api/check" ? payload.missionId : null,
            (msg) => {
              outBox.innerHTML = `<div class="console-box">${esc(msg)}</div>`;
            }
          );
        }
        outBox.innerHTML = `<div class="console-box">Running Python...</div>`;
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          return await res.json();
        } catch {
          serverOnline = false;
          return await runInPyodide(
            payload.code,
            endpoint === "/api/check" ? payload.missionId : null,
            (msg) => {
              outBox.innerHTML = `<div class="console-box">${esc(msg)}</div>`;
            }
          );
        }
      }

      document.getElementById("run-code-btn").onclick = async () => {
        const data = await executeCode("/api/run", { code: editor.value });
        if (!data) return;
        const msg = [data.stdout, data.stderr].filter(Boolean).join("\n") || "(Code chala — koi print() output nahi tha)";
        outBox.innerHTML = `<div class="console-box ${data.ok ? "pass" : "fail"}">${esc(msg)}</div>`;
      };

      const checkBtn = document.getElementById("check-mission-btn");
      if (checkBtn) {
        checkBtn.onclick = async () => {
          const data = await executeCode("/api/check", { code: editor.value, missionId: ch.id });
          if (!data) return;
          if (data.ok && !state.solvedMissions[ch.id]) {
            state.solvedMissions[ch.id] = true;
            state.xp += 100;
            saveState();
          }
          const msg = [data.stdout, data.stderr].filter(Boolean).join("\n");
          outBox.innerHTML = `<div class="console-box ${data.ok ? "pass" : "fail"}">${esc(msg)}</div>`;
        };
      }

      document.getElementById("hint-code-btn").onclick = () => {
        outBox.innerHTML = `<div class="console-box"><strong>Hint:</strong> ${formatInlineCode(lab.hint)}</div>`;
      };

      document.getElementById("sol-code-btn").onclick = () => {
        editor.value = lab.solution;
        state.savedCode[ch.id] = lab.solution;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        outBox.innerHTML = `<div class="console-box">Solution load kar diya! Ab 'Run Code' ya 'Check Mission' dabao.</div>`;
      };

      document.getElementById("reset-code-btn").onclick = () => {
        editor.value = lab.starterCode;
        state.savedCode[ch.id] = lab.starterCode;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        outBox.innerHTML = "";
      };
    }

    if (state.activeTab === "cards") {
      document.getElementById("flashcard-box").onclick = () => {
        cardFlipped = !cardFlipped;
        renderMain();
      };
      document.getElementById("prev-card-btn").onclick = () => {
        cardIndex = (cardIndex - 1 + ch.flashcards.length) % ch.flashcards.length;
        cardFlipped = false;
        renderMain();
      };
      document.getElementById("next-card-btn").onclick = () => {
        cardIndex = (cardIndex + 1) % ch.flashcards.length;
        cardFlipped = false;
        renderMain();
      };
    }
  }

  function renderWeakMode(main) {
    if (state.weakQueue.length === 0) {
      main.innerHTML = `
        <div class="card analogy">
          <h3>Bhoolna Mana Hai — Weak-Spot Review</h3>
          <p style="margin:0;">Shabaash Boss! Abhi aapke Weak-Spot Queue me <strong>0</strong> galat sawal hain.</p>
        </div>
      `;
      return;
    }

    const item = state.weakQueue[0];
    const ch = DATA.chapters.find((c) => c.id === item.chId);
    const q = ch.games[item.qIdx];

    if (q.type === "blocks") {
      // Auto-clear or show block order as readable answer check
      main.innerHTML = `
        <div class="chapter-header">
          <div><h2>Weak-Spot Review (${state.weakQueue.length} Pending)</h2><div class="meta-row">From: ${esc(ch.title)}</div></div>
        </div>
        <div class="game-box">
          <h3>${formatInlineCode(q.prompt)}</h3>
          <pre><code>${esc(q.blocks.join("\n"))}</code></pre>
          <p>${formatInlineCode(q.explain)}</p>
          <button class="btn primary" id="weak-clear-block">Samajh Aa Gaya (+15 XP) →</button>
        </div>
      `;
      document.getElementById("weak-clear-block").onclick = () => {
        state.weakQueue.shift();
        state.xp += 15;
        saveState();
        renderMain();
      };
      return;
    }

    main.innerHTML = `
      <div class="chapter-header">
        <div>
          <h2>Weak-Spot Review (${state.weakQueue.length} Pending)</h2>
          <div class="meta-row">From: ${esc(ch.title)}</div>
        </div>
      </div>
      <div class="game-box">
        <div class="game-header">
          <span class="badge-type">Revenge Question</span>
          <span style="color:var(--muted); font-size:0.86rem;">Sahi karke queue se hatao!</span>
        </div>
        <h3 style="margin-top:0;">${formatInlineCode(q.prompt)}</h3>
        ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}
        <div class="options-grid">
          ${q.options.map((opt, idx) => `<button class="option-btn" data-opt="${idx}">${formatInlineCode(opt)}</button>`).join("")}
        </div>
        <div id="weak-feedback"></div>
        <div class="row-actions">
          <button class="btn primary" id="weak-next-btn" style="display:none;">Next Weak Question →</button>
        </div>
      </div>
    `;

    const optBtns = main.querySelectorAll(".option-btn");
    let answered = false;
    optBtns.forEach((btn) => {
      btn.onclick = () => {
        if (answered) return;
        answered = true;
        const picked = Number(btn.getAttribute("data-opt"));
        const isRight = picked === q.answer;
        optBtns.forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("correct");
          else if (idx === picked && !isRight) b.classList.add("wrong");
        });

        if (isRight) {
          state.weakQueue.shift();
          state.xp += 15;
        } else {
          state.weakQueue.push(state.weakQueue.shift());
        }
        saveState();

        document.getElementById("weak-feedback").innerHTML = `
          <div class="feedback-box">
            <strong style="color:${isRight ? "var(--accent)" : "var(--danger)"};">
              ${isRight ? "Clear! +15 XP — Queue se hat gaya!" : "Abhi bhi tricky hai — baad me phir aayega!"}
            </strong>
            <p style="margin:6px 0 0;">${formatInlineCode(q.explain)}</p>
          </div>
        `;
        document.getElementById("weak-next-btn").style.display = "inline-block";
      };
    });

    document.getElementById("weak-next-btn").onclick = () => renderMain();
  }

  let activeBossKey = "level1";

  function renderBossExam(main) {
    const exams = DATA.bossExams || { level1: DATA.bossExam };
    const levelNames = {
      level1: "Level 1 (Ch 1-5)",
      level2: "Level 2 (Ch 6-11)",
      level3: "Level 3 (Ch 12-18)",
      level4: "Level 4 (Ch 19-24)"
    };
    const qs = exams[activeBossKey] || DATA.bossExam;
    const bossTabsHtml = `
      <div class="tabs">
        ${Object.keys(levelNames).map((k) => `<button class="btn ${activeBossKey === k ? "active" : ""}" data-boss-lvl="${k}">${levelNames[k]}</button>`).join("")}
      </div>
    `;

    if (bossFinished) {
      const pct = Math.round((bossScore / qs.length) * 100);
      main.innerHTML = `
        <div class="chapter-header">
          <div><h2>${levelNames[activeBossKey]} Boss Exam</h2></div>
        </div>
        ${bossTabsHtml}
        <div class="card analogy">
          <h3>Boss Exam Complete!</h3>
          <p>Score: <strong>${bossScore} / ${qs.length} (${pct}%)</strong></p>
          <p>${pct >= 75 ? "Zabardast Boss! Is level ke concepts aapke control me hain!" : "Koi baat nahi Boss — mistakes review karke dubara attempt maaro!"}</p>
          <button class="btn primary" id="retry-boss-btn">Dubara Khelo (Retry Boss)</button>
        </div>
        ${bossMistakes.length ? `
          <div class="card trap">
            <h3>Mistake Breakdown</h3>
            ${bossMistakes.map((m) => `
              <div class="qa-item">
                <strong>${formatInlineCode(m.prompt)}</strong>
                <div>${formatInlineCode(m.explain)}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}
      `;
      main.querySelectorAll("[data-boss-lvl]").forEach((b) => {
        b.onclick = () => {
          activeBossKey = b.getAttribute("data-boss-lvl");
          bossIndex = 0; bossScore = 0; bossAnswered = false; bossFinished = false; bossMistakes = [];
          renderMain();
        };
      });
      document.getElementById("retry-boss-btn").onclick = () => {
        bossIndex = 0;
        bossScore = 0;
        bossAnswered = false;
        bossFinished = false;
        bossMistakes = [];
        renderMain();
      };
      return;
    }

    const q = qs[bossIndex];
    main.innerHTML = `
      <div class="chapter-header">
        <div>
          <h2>${levelNames[activeBossKey]} Boss Exam</h2>
          <div class="meta-row">Bina hints ke real trap questions • Har sahi jawab = +35 XP</div>
        </div>
      </div>
      ${bossTabsHtml}
      <div class="game-box">
        <div class="game-header">
          <span class="badge-type">Boss Battle</span>
          <span style="color:var(--muted); font-size:0.86rem;">Question ${bossIndex + 1} / ${qs.length} • Score: ${bossScore}</span>
        </div>
        <h3 style="margin-top:0;">${formatInlineCode(q.prompt)}</h3>
        ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}
        <div class="options-grid">
          ${q.options.map((opt, idx) => `<button class="option-btn" data-opt="${idx}">${formatInlineCode(opt)}</button>`).join("")}
        </div>
        <div id="boss-feedback"></div>
        <div class="row-actions">
          <button class="btn primary" id="boss-next-btn" style="display:none;">${bossIndex + 1 === qs.length ? "Finish Exam →" : "Next Boss Q →"}</button>
        </div>
      </div>
    `;

    main.querySelectorAll("[data-boss-lvl]").forEach((b) => {
      b.onclick = () => {
        activeBossKey = b.getAttribute("data-boss-lvl");
        bossIndex = 0; bossScore = 0; bossAnswered = false; bossFinished = false; bossMistakes = [];
        renderMain();
      };
    });

    const optBtns = main.querySelectorAll(".option-btn");
    optBtns.forEach((btn) => {
      btn.onclick = () => {
        if (bossAnswered) return;
        bossAnswered = true;
        const picked = Number(btn.getAttribute("data-opt"));
        const isRight = picked === q.answer;
        optBtns.forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("correct");
          else if (idx === picked && !isRight) b.classList.add("wrong");
        });
        if (isRight) {
          bossScore += 1;
          state.xp += 35;
          saveState();
        } else {
          bossMistakes.push(q);
        }
        document.getElementById("boss-feedback").innerHTML = `
          <div class="feedback-box">
            <strong style="color:${isRight ? "var(--accent)" : "var(--danger)"};">${isRight ? "Hit! +35 XP" : "Miss!"}</strong>
            <p style="margin:6px 0 0;">${formatInlineCode(q.explain)}</p>
          </div>
        `;
        document.getElementById("boss-next-btn").style.display = "inline-block";
      };
    });

    document.getElementById("boss-next-btn").onclick = () => {
      bossAnswered = false;
      if (bossIndex + 1 >= qs.length) {
        bossFinished = true;
        if (state.bossBestScore === null || bossScore > state.bossBestScore) {
          state.bossBestScore = bossScore;
          saveState();
        }
      } else {
        bossIndex += 1;
      }
      renderMain();
    };
  }

  function renderRoadmap(main) {
    main.innerHTML = `
      <div class="chapter-header">
        <div>
          <h2>ATBS 3rd Edition — Complete 25-Chapter + Appendix A Map</h2>
          <div class="meta-row">Sabhi 26 modules 100% LIVE hain! Kisi bhi card par click karke seedha shuru karein.</div>
        </div>
      </div>
      <div class="roadmap-grid">
        ${DATA.roadmap.map((r) => {
          const done = state.completedChapters.includes(r.id);
          return `
            <div class="roadmap-card ready" style="cursor:pointer;" data-open-ch="${r.id}">
              <div style="font-size:0.75rem; color:var(--muted); margin-bottom:4px;">${esc(r.module)}</div>
              <div style="font-weight:600; margin-bottom:8px;">${esc(r.title)}</div>
              <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
                <span style="color:var(--accent);">
                  ${done ? "Completed ✓" : "Open Module →"}
                </span>
                <span>+${r.xp} XP</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    main.querySelectorAll("[data-open-ch]").forEach((card) => {
      card.onclick = () => {
        state.activeView = "chapter";
        state.activeChapterId = Number(card.getAttribute("data-open-ch"));
        quizIndex = 0;
        quizAnswered = false;
        blockState = null;
        saveState();
        renderMain();
      };
    });
  }

  ["night", "sepia", "moss"].forEach((t) => {
    document.getElementById(`theme-${t}`).onclick = () => {
      state.theme = t;
      applyThemeAndFont();
      saveState();
    };
  });

  document.getElementById("font-down").onclick = () => {
    state.fontSize = Math.max(13, state.fontSize - 1);
    applyThemeAndFont();
    saveState();
  };

  document.getElementById("font-up").onclick = () => {
    state.fontSize = Math.min(21, state.fontSize + 1);
    applyThemeAndFont();
    saveState();
  };

  document.getElementById("mobile-menu-btn").onclick = () => {
    const sb = document.getElementById("sidebar");
    if (sb && sb.classList.contains("open")) closeMobileDrawer();
    else openMobileDrawer();
  };

  document.getElementById("close-drawer-btn").onclick = closeMobileDrawer;
  document.getElementById("drawer-backdrop").onclick = closeMobileDrawer;

  document.getElementById("mobile-theme-cycle").onclick = () => {
    const order = ["night", "sepia", "moss"];
    state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
    applyThemeAndFont();
    saveState();
  };

  document.querySelectorAll("[data-mtheme]").forEach((b) => {
    b.onclick = () => {
      state.theme = b.getAttribute("data-mtheme");
      applyThemeAndFont();
      saveState();
    };
  });

  document.getElementById("m-font-down").onclick = () => {
    state.fontSize = Math.max(13, state.fontSize - 1);
    applyThemeAndFont();
    saveState();
  };

  document.getElementById("m-font-up").onclick = () => {
    state.fontSize = Math.min(21, state.fontSize + 1);
    applyThemeAndFont();
    saveState();
  };

  document.getElementById("m-export-btn").onclick = () => document.getElementById("export-btn").click();
  document.getElementById("m-import-btn").onclick = () => document.getElementById("import-btn").click();

  document.getElementById("btn-weak-mode").onclick = () => {
    state.activeView = "weak";
    closeMobileDrawer();
    saveState();
    renderMain();
  };

  document.getElementById("btn-boss-exam").onclick = () => {
    state.activeView = "boss";
    bossIndex = 0;
    bossScore = 0;
    bossAnswered = false;
    bossFinished = false;
    bossMistakes = [];
    closeMobileDrawer();
    saveState();
    renderMain();
  };

  document.getElementById("btn-roadmap").onclick = () => {
    state.activeView = "roadmap";
    closeMobileDrawer();
    saveState();
    renderMain();
  };

  document.getElementById("export-btn").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "atbs_progress.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  document.getElementById("import-btn").onclick = () => {
    document.getElementById("import-file").click();
  };

  document.getElementById("import-file").onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state = { ...defaultState, ...JSON.parse(reader.result) };
        applyThemeAndFont();
        saveState();
        renderMain();
      } catch {
        alert("Invalid progress JSON file.");
      }
    };
    reader.readAsText(file);
  };

  updateStreak();
  applyThemeAndFont();
  renderHud();
  renderSidebar();
  checkServerHealth().then(() => renderMain());
})();
