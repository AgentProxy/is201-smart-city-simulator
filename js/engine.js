/**
 * ============================================================================
 * PURE JS RULE ENGINE & UI RENDERER — GROUP NULL & VOID
 * Evaluates decisions + conditional interactions and updates:
 *   1. Consequence Dashboard (0–100 bars)
 *   2. Dynamic Toy-Car City SVG Layers
 *   3. Live Ethical Explanations (Who gains, who loses, trade-offs)
 *   4. Page 3 & Page 4 auto-generated documentation tables
 * ============================================================================
 */

(function () {
  // Helper: clamp score between 0 and 100
  const clamp = (val) => Math.max(0, Math.min(100, Math.round(val)));

  // Current user state (initialized from defaults)
  const state = {};
  MODEL_DATA.decisions.forEach((d) => {
    state[d.id] = d.defaultOption;
  });

  // Core transparent rule evaluation
  function evaluateModel(currentState) {
    const scores = {};
    const activeRuleLogs = [];
    const triggeredInteractions = [];

    // 1. Start from baseline
    MODEL_DATA.indicators.forEach((ind) => {
      scores[ind.id] = ind.baseline;
    });

    // 2. Apply single-variable rules
    MODEL_DATA.decisions.forEach((dec) => {
      const selectedVal = currentState[dec.id];
      const opt = dec.options.find((o) => o.value === selectedVal);
      if (!opt) return;

      Object.entries(opt.effects).forEach(([indId, delta]) => {
        if (scores[indId] !== undefined) {
          scores[indId] += delta;
        }
      });

      activeRuleLogs.push({
        variable: dec.label,
        choice: opt.label,
        effects: opt.effects,
        rationale: opt.rationale
      });
    });

    // 3. Apply conditional variable interactions (4+ pairs)
    MODEL_DATA.interactions.forEach((inter) => {
      if (inter.condition(currentState)) {
        Object.entries(inter.effects).forEach(([indId, delta]) => {
          if (scores[indId] !== undefined) {
            scores[indId] += delta;
          }
        });
        triggeredInteractions.push(inter);
      }
    });

    // 4. Clamp all final scores to 0–100
    Object.keys(scores).forEach((k) => {
      scores[k] = clamp(scores[k]);
    });

    return { scores, activeRuleLogs, triggeredInteractions };
  }

  // ==========================================================================
  // PAGE 2: SIMULATOR RENDERER
  // ==========================================================================
  function initSimulatorPage() {
    const controlsContainer = document.getElementById("decision-controls");
    if (!controlsContainer) return; // Not on simulator.html

    // Render Decision Controls
    controlsContainer.innerHTML = MODEL_DATA.decisions
      .map(
        (dec) => `
        <div class="decision-group">
          <div class="decision-title">${dec.label}</div>
          <div class="decision-desc">${dec.description}</div>
          <div class="option-pills" data-decision="${dec.id}">
            ${dec.options
              .map(
                (opt) => `
              <button
                type="button"
                class="pill-btn ${state[dec.id] === opt.value ? "selected" : ""}"
                data-value="${opt.value}">
                ${opt.label}
              </button>`
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    // Bind Click Events
    controlsContainer.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.closest(".option-pills");
        const decId = group.dataset.decision;
        const val = btn.dataset.value;

        state[decId] = val;

        group.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");

        updateSimulatorUI();
      });
    });

    // Reset button
    const resetBtn = document.getElementById("reset-sim-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        MODEL_DATA.decisions.forEach((d) => {
          state[d.id] = d.defaultOption;
        });
        initSimulatorPage();
        updateSimulatorUI();
      });
    }

    updateSimulatorUI();
  }

  function updateSimulatorUI() {
    const { scores, triggeredInteractions } = evaluateModel(state);

    // 1. Update Consequence Bars
    const dashboardEl = document.getElementById("consequence-bars");
    if (dashboardEl) {
      dashboardEl.innerHTML = MODEL_DATA.indicators
        .map((ind) => {
          const val = scores[ind.id];
          let barColor = "#10b981"; // green
          if (val < 40) barColor = "#ef4444"; // red
          else if (val < 65) barColor = "#f59e0b"; // amber

          return `
            <div class="indicator-row">
              <div class="indicator-meta">
                <div>
                  <span class="indicator-name">${ind.name}</span>
                  <span class="indicator-pillar">· ${ind.pillar}</span>
                </div>
                <span class="indicator-score" style="color:${barColor}">${val}/100</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${val}%; background:${barColor};"></div>
              </div>
              <div class="indicator-hint">${ind.description}</div>
            </div>
          `;
        })
        .join("");
    }

    // 2. Update Dynamic Toy-Car City SVG Layers
    updateCityIllustration(scores);

    // 3. Update Live Ethical Explanations
    updateEthicalExplanations(scores, triggeredInteractions);
  }

  function updateCityIllustration(scores) {
    const toggleLayer = (id, show) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (show) el.classList.remove("hidden-layer");
      else el.classList.add("hidden-layer");
    };

    // Layer 1: Extra cameras appear on moderate or everywhere coverage
    toggleLayer("layer-cameras-mid", state.coverage === "moderate" || state.coverage === "everywhere");
    toggleLayer("layer-cameras-high", state.coverage === "everywhere");

    // Layer 2: Biometric scan cones appear when facial recognition is watchlist or live_tracking
    toggleLayer("layer-scan-cones", state.facial_rec !== "disabled");
    toggleLayer("layer-live-alerts", state.facial_rec === "live_tracking");

    // Layer 3: Toy police cruisers spawn when oversight is spot_check or automated
    toggleLayer("layer-police-cars", state.oversight !== "human_review");

    // Layer 4: Cloud data tower & vendor links appear on indefinite storage or any non-warrant-gated sharing (multi-agency or commercial)
    toggleLayer("layer-data-tower", state.retention === "indefinite" || state.sharing !== "police_only");

    // Layer 5: Solar panels vs Grid smog clouds
    toggleLayer("layer-solar-panels", state.power === "solar");
    toggleLayer("layer-grid-smog", state.power === "grid");

    // Update Mode Badge above SVG
    const badge = document.getElementById("city-mode-badge");
    if (badge) {
      if (scores.privacy < 40 || scores.equity < 40) {
        badge.textContent = "High Surveillance State (Low Privacy / Equity)";
        badge.className = "mode-badge high-surveillance";
      } else if (scores.privacy >= 65 && scores.governance >= 65) {
        badge.textContent = "Rights-Balanced Smart City";
        badge.className = "mode-badge";
      } else {
        badge.textContent = "Mixed Trade-Off Configuration";
        badge.className = "mode-badge";
      }
    }
  }

  function updateEthicalExplanations(scores, triggeredInteractions) {
    const gainsEl = document.getElementById("exp-gains");
    const losesEl = document.getElementById("exp-loses");
    const tradeoffEl = document.getElementById("exp-tradeoff");
    const interactionsEl = document.getElementById("exp-interactions");

    if (!gainsEl) return;

    // Who Gains
    const gains = [];
    if (scores.safety >= 65) gains.push("Law enforcement & emergency dispatchers gain rapid incident visibility.");
    if (scores.privacy >= 65) gains.push("Everyday commuters retain anonymity and freedom from tracking in public spaces.");
    if (scores.governance >= 70) gains.push("Citizens & oversight bodies gain strong due-process protections against false flags.");
    if (scores.sustainability >= 70) gains.push("Municipal taxpayers & local environment benefit from low-carbon edge computing.");
    if (gains.length === 0) gains.push("No single stakeholder group achieves strong protection under this mixed setup.");

    gainsEl.innerHTML = `<ul>${gains.map((g) => `<li>${g}</li>`).join("")}</ul>`;

    // Who Loses
    const loses = [];
    if (scores.privacy < 50) loses.push("Ordinary citizens lose public anonymity and face heightened data-breach exposure.");
    if (scores.equity < 50) loses.push("Marginalized or heavily policed neighborhoods bear disproportionate false-positive stops.");
    if (scores.safety < 50) loses.push("Emergency responders have narrower visibility, slowing response in unmonitored zones.");
    if (scores.sustainability < 50) loses.push("Local power grid & climate goals absorb heavy 24/7 AI inference energy costs.");
    if (loses.length === 0) loses.push("Harms are currently mitigated across primary stakeholder groups.");

    losesEl.innerHTML = `<ul>${loses.map((l) => `<li>${l}</li>`).join("")}</ul>`;

    // Core Ethical Trade-Off
    tradeoffEl.innerHTML = `
      <p>
        <strong>Safety (${scores.safety}) vs. Privacy (${scores.privacy}) & Equity (${scores.equity}):</strong>
        ${
          scores.safety > scores.privacy + 15
            ? "Prioritizing rapid deterrence and broad camera coverage creates a consequentialist safety gain at the deontological cost of citizen privacy and due process."
            : scores.privacy > scores.safety + 15
            ? "Strict data minimization and human oversight protect fundamental rights and fairness, accepting slower automated detection."
            : "Current settings balance moderate public safety gains against bounded privacy and governance safeguards."
        }
      </p>
    `;

    // Triggered Variable Interactions
    if (triggeredInteractions.length === 0) {
      interactionsEl.innerHTML = `<p>No compounding interaction penalties or bonuses triggered by your current combination. Try pairing <em>Live Facial Recognition</em> with <em>Fully Automated Dispatch</em> to see interaction effects.</p>`;
    } else {
      interactionsEl.innerHTML = `<ul>${triggeredInteractions
        .map((i) => `<li><strong>${i.label}:</strong> ${i.justification}</li>`)
        .join("")}</ul>`;
    }
  }

  // ==========================================================================
  // PAGE 3: HOW THE MODEL WORKS RENDERER
  // ==========================================================================
  function initModelPage() {
    const rulesBody = document.getElementById("rules-table-body");
    const interBody = document.getElementById("interactions-table-body");
    const assumptionsList = document.getElementById("assumptions-list");

    if (rulesBody) {
      rulesBody.innerHTML = MODEL_DATA.decisions
        .map((dec) =>
          dec.options
            .map((opt, idx) => {
              const effectBadges = Object.entries(opt.effects)
                .map(([k, v]) => `<span class="tag">${k}: ${v > 0 ? "+" + v : v}</span>`)
                .join(" ");
              return `
                <tr>
                  <td>${idx === 0 ? `<strong>${dec.label}</strong>` : ""}</td>
                  <td>${opt.label}</td>
                  <td>${effectBadges || "Baseline (0)"}</td>
                  <td>${opt.rationale}</td>
                </tr>
              `;
            })
            .join("")
        )
        .join("");
    }

    if (interBody) {
      interBody.innerHTML = MODEL_DATA.interactions
        .map((inter) => {
          const effectBadges = Object.entries(inter.effects)
            .map(([k, v]) => `<span class="tag">${k}: ${v > 0 ? "+" + v : v}</span>`)
            .join(" ");
          return `
            <tr>
              <td><strong>${inter.label}</strong></td>
              <td>${effectBadges}</td>
              <td>${inter.concept}</td>
              <td>${inter.justification}<br><small style="color:#64748b;"><em>Assumption: ${inter.assumption}</em></small></td>
            </tr>
          `;
        })
        .join("");
    }

    if (assumptionsList) {
      assumptionsList.innerHTML = MODEL_DATA.assumptions.map((a) => `<li>${a}</li>`).join("");
    }
  }

  // ==========================================================================
  // PAGE 4: REFERENCES, AI USE & CONTRIBUTIONS RENDERER
  // ==========================================================================
  function initReferencesPage() {
    const refList = document.getElementById("references-list");
    const aiBody = document.getElementById("ai-table-body");
    const contribBody = document.getElementById("contrib-table-body");

    if (refList) {
      refList.innerHTML = MODEL_DATA.references
        .map((r) => `<li style="margin-bottom:0.65rem;">${r.citation} <br><small style="color:#64748b;">${r.note}</small></li>`)
        .join("");
    }

    if (aiBody) {
      aiBody.innerHTML = MODEL_DATA.aiDeclaration
        .map(
          (row) => `
          <tr>
            <td><strong>${row.tool}</strong></td>
            <td>${row.tasks}</td>
            <td>${row.verification}</td>
          </tr>
        `
        )
        .join("");
    }

    if (contribBody) {
      contribBody.innerHTML = MODEL_DATA.contributions
        .map(
          (c) => `
          <tr>
            <td><strong>${c.member}</strong></td>
            <td>${c.role}</td>
            <td>${c.tasks}</td>
          </tr>
        `
        )
        .join("");
    }
  }

  // Run appropriate page initializer
  document.addEventListener("DOMContentLoaded", () => {
    initSimulatorPage();
    initModelPage();
    initReferencesPage();
  });
})();
