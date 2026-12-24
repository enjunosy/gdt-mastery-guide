(() => {
  const { GUIDE_CATEGORIES, SYMBOLS, MODIFIERS, GLOSSARY } = window.GDT_DATA;

  let activeCategory = "all";
  let activeTopicId = null;
  let activeGlossaryCat = "all";
  let savedScrollY = 0;

  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menuBtn");

  function allTopicsFlat() {
    const flat = [];
    GUIDE_CATEGORIES.forEach(cat => {
      cat.topics.forEach(topic => flat.push({ topic, category: cat }));
    });
    return flat;
  }

  function switchView(target, preserveScroll = false) {
    document.querySelectorAll(".nav-btn").forEach(b => {
      const active = b.dataset.view === target || (target === "section" && b.dataset.view === "guide");
      b.classList.toggle("active", active);
    });
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${target}`));
    sidebar.classList.remove("open");
    if (!preserveScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTopicId = null;
      switchView(btn.dataset.view);
    });
  });

  // Topic Filters & 16-Guide Index
  function renderTopicFilters() {
    const row = document.getElementById("topicFilters");
    const total = GUIDE_CATEGORIES.reduce((n, c) => n + c.topics.length, 0);
    row.innerHTML = [
      `<button type="button" class="pill-btn ${activeCategory === "all" ? "active" : ""}" data-topic="all">All Topics (${total})</button>`,
      ...GUIDE_CATEGORIES.map(c =>
        `<button type="button" class="pill-btn ${activeCategory === c.id ? "active" : ""}" data-topic="${c.id}">${c.label} (${c.topics.length})</button>`
      )
    ].join("");
  }

  document.getElementById("topicFilters").addEventListener("click", e => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    activeCategory = btn.dataset.topic;
    renderTopicFilters();
    renderGuide();
  });

  function renderGuide() {
    const container = document.getElementById("guideContainer");
    container.innerHTML = "";
    const list = activeCategory === "all"
      ? GUIDE_CATEGORIES
      : GUIDE_CATEGORIES.filter(c => c.id === activeCategory);

    list.forEach(group => {
      const card = document.createElement("div");
      card.className = "phase-card";
      card.innerHTML = `
        <div class="phase-head">
          <div>
            <div class="category-badge">${group.label}</div>
            <div class="phase-title">${group.title}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.15rem;">${group.description}</div>
          </div>
          <span class="topic-count">${group.topics.length} ${group.topics.length === 1 ? "section" : "sections"}</span>
        </div>
        <div class="lesson-list"></div>
      `;

      const topicList = card.querySelector(".lesson-list");
      group.topics.forEach(topic => {
        const row = document.createElement("div");
        row.className = "topic-row";
        row.innerHTML = `
          <button type="button" class="lesson-open">
            <span class="lesson-meta">${topic.code}</span>
            <span class="lesson-name">${topic.title}</span>
            <span class="lesson-summary">${topic.summary}</span>
          </button>
          <button type="button" class="open-chip">Open section →</button>
        `;
        const openHandler = () => openSectionPage(topic.id, true);
        row.querySelector(".lesson-open").addEventListener("click", openHandler);
        row.querySelector(".open-chip").addEventListener("click", openHandler);
        topicList.appendChild(row);
      });

      container.appendChild(card);
    });
  }

  // Dedicated Section Content Page
  function renderPillarCard(num, title, items) {
    return `
      <div class="pillar-card">
        <div class="pillar-head">
          <div class="pillar-num">${num}</div>
          <h3>${title}</h3>
        </div>
        <div class="pillar-body">
          <ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  }

  function openSectionPage(topicId, saveScroll = false) {
    const flat = allTopicsFlat();
    const idx = flat.findIndex(entry => entry.topic.id === topicId);
    if (idx === -1) return;

    if (saveScroll) savedScrollY = window.scrollY;
    activeTopicId = topicId;
    const { topic, category } = flat[idx];

    document.getElementById("sectionPageBreadcrumb").textContent = `${category.label} • ${idx + 1} of ${flat.length}`;
    document.getElementById("sectionPageCode").textContent = topic.code;
    document.getElementById("sectionPageTitle").textContent = topic.title;
    document.getElementById("sectionPageSummary").textContent = topic.summary;

    document.getElementById("sectionPillars").innerHTML = [
      renderPillarCard("1", "The Grammar", topic.grammar),
      renderPillarCard("2", "The Two Golden Rules (Rule #1 & Rule #2)", topic.goldenRules),
      renderPillarCard("3", "The Background", topic.background),
      renderPillarCard("4", "The Foundation", topic.foundation)
    ].join("");

    const prevBtn = document.getElementById("sectionPrevBtn");
    const nextBtn = document.getElementById("sectionNextBtn");
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === flat.length - 1;
    prevBtn.onclick = () => { if (idx > 0) openSectionPage(flat[idx - 1].topic.id, false); };
    nextBtn.onclick = () => { if (idx < flat.length - 1) openSectionPage(flat[idx + 1].topic.id, false); };

    switchView("section");
  }

  function goBackToGuides() {
    if (!activeTopicId) return;
    activeTopicId = null;
    switchView("guide", true);
    requestAnimationFrame(() => window.scrollTo({ top: savedScrollY, behavior: "smooth" }));
  }

  document.getElementById("sectionBackTopBtn").addEventListener("click", goBackToGuides);
  document.getElementById("sectionBackBottomBtn").addEventListener("click", goBackToGuides);

  document.addEventListener("keydown", e => {
    if (!activeTopicId) return;
    const tag = (e.target && e.target.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "Backspace" || e.key === "Escape") {
      e.preventDefault();
      goBackToGuides();
    }
  });

  // Symbols & Modifiers
  function renderSymbols(cat = "all") {
    const grid = document.getElementById("symbolsGrid");
    const items = cat === "all" ? SYMBOLS : SYMBOLS.filter(s => s.cat === cat);
    grid.innerHTML = items.map(s => `
      <div class="card">
        <div class="symbol-top">
          <div class="symbol-glyph">${s.sym}</div>
          <div>
            <h3>${s.name}</h3>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.2rem;">
              <span class="badge">${s.cat}</span>
              <span class="badge ${s.datum === "No" ? "badge-amber" : "badge-green"}">Datum: ${s.datum}</span>
            </div>
          </div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-muted);">${s.desc}</p>
      </div>
    `).join("");
  }

  document.getElementById("symbolFilters").addEventListener("click", e => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    document.querySelectorAll("#symbolFilters .pill-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderSymbols(btn.dataset.cat);
  });

  function renderModifiers() {
    document.getElementById("modifiersGrid").innerHTML = MODIFIERS.map(m => `
      <div class="card">
        <div class="symbol-top">
          <div class="symbol-glyph" style="width:38px;height:38px;font-size:1.15rem;">${m.sym}</div>
          <h3>${m.name}</h3>
        </div>
        <p style="font-size:0.85rem;color:var(--text-muted);">${m.desc}</p>
      </div>
    `).join("");
  }

  // FCF Builder
  const fcfSymSelect = document.getElementById("fcfSym");
  SYMBOLS.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s.name;
    opt.textContent = `${s.sym}  ${s.name} (${s.cat})`;
    if (s.name === "Position") opt.selected = true;
    fcfSymSelect.appendChild(opt);
  });

  const NO_MMC_LMC_SYMS = new Set([
    "Circularity (Roundness)",
    "Cylindricity",
    "Profile of a Line",
    "Profile of a Surface",
    "Circular Runout",
    "Total Runout"
  ]);

  function updateFCF() {
    const symObj = SYMBOLS.find(s => s.name === fcfSymSelect.value);
    const zone = document.getElementById("fcfZone").value;
    const tol = document.getElementById("fcfTol").value || "0.00";
    const mod = document.getElementById("fcfMod").value;
    const extra = document.getElementById("fcfExtra").value;
    const d1 = document.getElementById("fcfPrimary").value;
    const d1m = document.getElementById("fcfPrimaryMod").value;
    const d2 = document.getElementById("fcfSecondary").value;
    const d3 = document.getElementById("fcfTertiary").value;

    const cells = [
      `<div class="fcf-cell">${symObj.sym}</div>`,
      `<div class="fcf-cell">${zone ? `<span>${zone}</span>` : ""}<span>${tol}</span>${mod ? `<span class="fcf-mod">${mod}</span>` : ""}${extra ? `<span class="fcf-mod">${extra}</span>` : ""}</div>`
    ];
    if (d1) cells.push(`<div class="fcf-cell"><span>${d1}</span>${d1m ? `<span class="fcf-mod">${d1m}</span>` : ""}</div>`);
    if (d2) cells.push(`<div class="fcf-cell"><span>${d2}</span></div>`);
    if (d3) cells.push(`<div class="fcf-cell"><span>${d3}</span></div>`);

    document.getElementById("fcfPreview").innerHTML = cells.join("");

    const modText = mod === "M"
      ? "at Maximum Material Condition (MMC — additional tolerance permitted upon departure from MMC)"
      : mod === "L"
        ? "at Least Material Condition (LMC — additional tolerance permitted upon departure from LMC)"
        : "Regardless of Feature Size (RFS — Rule #2 default)";
    const zoneText = zone === "⌀" ? "cylindrical" : zone === "S⌀" ? "spherical" : "parallel-plane / uniform";
    const datums = [
      d1 ? `Datum Feature ${d1} (${d1m === "M" ? "MMB" : d1m === "L" ? "LMB" : "RMB"})` : null,
      d2 ? `Datum Feature ${d2} (RMB)` : null,
      d3 ? `Datum Feature ${d3} (RMB)` : null
    ].filter(Boolean);

    document.getElementById("fcfReading").innerHTML =
      `This feature's <strong>${symObj.name.toLowerCase()}</strong> is controlled within a <strong>${zoneText} tolerance zone of ${tol}</strong> ${modText}${datums.length ? `, relative to <strong>${datums.join(", then ")}</strong>` : " (no datum feature references)"}.`;

    const note = document.getElementById("fcfNote");
    if (symObj.cat === "Form" && datums.length) {
      note.innerHTML = `<strong>Invalid FCF:</strong> ${symObj.name} is a Form tolerance (Sec. 8) and does not reference datum features.`;
    } else if (NO_MMC_LMC_SYMS.has(symObj.name) && mod) {
      note.innerHTML = `<strong>Rule #2 Note (Sec. 5.9.1):</strong> ${symObj.name} cannot be modified with MMC (Ⓜ) or LMC (Ⓛ); RFS applies.`;
    } else if (symObj.cat === "Runout" && d1m) {
      note.innerHTML = `<strong>Note:</strong> Runout tolerances (Sec. 12) apply RFS relative to a datum axis.`;
    } else if (symObj.datum === "Required" && !d1) {
      note.innerHTML = `<strong>Missing Datum:</strong> ${symObj.name} requires at least a primary datum feature reference.`;
    } else {
      note.innerHTML = `<strong>Valid FCF Syntax (Sec. 6.4):</strong> Read left-to-right — characteristic symbol, zone/tolerance/modifiers, and datum feature references in order of precedence.`;
    }
  }

  ["fcfSym", "fcfZone", "fcfTol", "fcfMod", "fcfExtra", "fcfPrimary", "fcfPrimaryMod", "fcfSecondary", "fcfTertiary"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateFCF);
    document.getElementById(id).addEventListener("change", updateFCF);
  });

  // Calculators
  function updateVC() {
    const type = document.getElementById("vcType").value;
    const mod = document.getElementById("vcMod").value;
    const min = parseFloat(document.getElementById("vcMin").value) || 0;
    const max = parseFloat(document.getElementById("vcMax").value) || 0;
    const geo = parseFloat(document.getElementById("vcGeo").value) || 0;
    const act = parseFloat(document.getElementById("vcActual").value) || 0;

    const mmc = type === "internal" ? min : max;
    const lmc = type === "internal" ? max : min;
    const ref = mod === "MMC" ? mmc : lmc;
    const vc = mod === "MMC"
      ? (type === "internal" ? mmc - geo : mmc + geo)
      : (type === "internal" ? lmc + geo : lmc - geo);
    const additionalTol = Math.max(0, Math.abs(act - ref));
    const totalTol = geo + additionalTol;
    const inLimits = act >= min && act <= max;

    document.getElementById("vcResult").innerHTML = `
      <div>MMC: <strong>${mmc.toFixed(3)}</strong> | LMC: <strong>${lmc.toFixed(3)}</strong></div>
      <div class="result-highlight">Virtual Condition (VC): ${vc.toFixed(3)}</div>
      <div>Additional Tolerance (Departure @ ${act.toFixed(3)}): <strong>+${additionalTol.toFixed(3)}</strong></div>
      <div>Total Permissible Geometric Tolerance: <strong>${totalTol.toFixed(3)}</strong></div>
      <div style="color:${inLimits ? "var(--green)" : "var(--rose)"};">${inLimits ? "✓ Actual mating size is within limits of size." : "✕ Actual mating size violates limits of size."}</div>
    `;
  }

  ["vcType", "vcMod", "vcMin", "vcMax", "vcGeo", "vcActual"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateVC);
    document.getElementById(id).addEventListener("change", updateVC);
  });

  function updateFastener() {
    const mode = document.getElementById("fastCase").value;
    const H = parseFloat(document.getElementById("fastH").value) || 0;
    const F = parseFloat(document.getElementById("fastF").value) || 0;
    const T = mode === "floating" ? H - F : (H - F) / 2;

    document.getElementById("fastResult").innerHTML = `
      <div>Appendix B Formula: <strong>${mode === "floating" ? "T = H − F" : "T = (H − F) / 2"}</strong></div>
      <div class="result-highlight">Positional Tolerance at MMC: ⌀${T.toFixed(3)} Ⓜ</div>
      <div>Total Clearance (H − F): ${(H - F).toFixed(3)}</div>
    `;
  }

  ["fastCase", "fastH", "fastF"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateFastener);
    document.getElementById(id).addEventListener("change", updateFastener);
  });

  // Glossary (All 70 Sec. 3 terms + standard rules)
  function renderGlossary(filter = "") {
    const q = filter.trim().toLowerCase();
    const items = GLOSSARY.filter(g => {
      const catOk = activeGlossaryCat === "all" || g.cat === activeGlossaryCat;
      const qOk = !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q) || g.ref.toLowerCase().includes(q);
      return catOk && qOk;
    });

    document.getElementById("glossaryCountLabel").textContent =
      `Showing ${items.length} of ${GLOSSARY.length} ASME Y14.5-2018 defined terms and rules.`;

    const grid = document.getElementById("glossaryGrid");
    if (!items.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;color:var(--text-muted);">No matching manual terms found.</div>`;
      return;
    }
    grid.innerHTML = items.map(g => `
      <div class="glossary-item">
        <div class="glossary-meta">
          <span class="glossary-term">${g.term}</span>
          <span class="glossary-ref">${g.ref}</span>
        </div>
        <div class="glossary-def">${g.def}</div>
      </div>
    `).join("");
  }

  document.getElementById("glossaryFilters").addEventListener("click", e => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    activeGlossaryCat = btn.dataset.gcat;
    document.querySelectorAll("#glossaryFilters .pill-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderGlossary(document.getElementById("glossarySearch").value);
  });

  document.getElementById("glossarySearch").addEventListener("input", e => renderGlossary(e.target.value));

  // Init
  renderTopicFilters();
  renderGuide();
  renderSymbols("all");
  renderModifiers();
  updateFCF();
  updateVC();
  updateFastener();
  renderGlossary("");
})();
