(() => {
  const scenes = Array.from(document.querySelectorAll(".scene"));
  const total = scenes.length;
  let current = 1;

  const progressFill = document.getElementById("progressFill");
  const stepDots = document.getElementById("stepDots");
  const bottomStatus = document.getElementById("bottomStatus");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  // Shared simulated state
  let estimatedSP = 5200;
  let condAnswers = { screen: null, battery: null, func: null };
  let offerSent = false;
  let handoffConfirmed = false;

  function renderArt(root = document) {
    if (!window.BARTR_TRADE_ART) return;
    root.querySelectorAll("[data-art]").forEach((el) => {
      const key = el.getAttribute("data-art");
      const bg = el.getAttribute("data-bg") || "#EFE9DC";
      const view = el.getAttribute("data-view") || "front";
      if (key === "pixel6a") {
        el.innerHTML = window.BARTR_TRADE_ART.pixel6a(view, bg);
      } else if (window.BARTR_TRADE_ART[key]) {
        el.innerHTML = window.BARTR_TRADE_ART[key](bg);
      }
    });
  }

  function renderStepDots() {
    stepDots.innerHTML = scenes
      .map((s) => {
        const n = Number(s.dataset.scene);
        const cls = n < current ? "done" : n === current ? "active" : "";
        return `<button class="step-dot ${cls}" data-step="${n}" type="button" aria-label="Go to Scene ${n}: ${s.dataset.label}"></button>`;
      })
      .join("");
    stepDots.querySelectorAll("[data-step]").forEach((btn) => {
      btn.addEventListener("click", () => goTo(Number(btn.dataset.step)));
    });
  }

  function goTo(n) {
    current = Math.max(1, Math.min(total, n));
    scenes.forEach((s) => s.classList.toggle("active", Number(s.dataset.scene) === current));

    const activeScene = scenes[current - 1];
    const label = activeScene ? activeScene.dataset.label : "";
    progressFill.style.width = `${((current - 1) / (total - 1)) * 100}%`;
    bottomStatus.textContent = `Scene ${current} of ${total} · ${label}`;

    btnPrev.disabled = current === 1;
    btnPrev.style.opacity = current === 1 ? "0.4" : "1";

    if (current === 1) {
      btnNext.textContent = "Start your trade →";
    } else if (current === total) {
      btnNext.textContent = "Replay from start ↺";
    } else {
      btnNext.textContent = "Next →";
    }

    renderStepDots();
    history.replaceState(null, "", `#scene-${current}`);

    if (current === 7) {
      triggerExchangeAnimation();
    }

    window.scrollTo({
      top: 0,
      behavior: document.body.classList.contains("reduce-motion") ? "auto" : "smooth",
    });
  }

  // Top & Bottom Navigation
  document.getElementById("btnHome").addEventListener("click", () => goTo(1));
  document.getElementById("btnStartTrade").addEventListener("click", () => goTo(2));
  btnPrev.addEventListener("click", () => goTo(current - 1));
  btnNext.addEventListener("click", () => goTo(current === total ? 1 : current + 1));

  // Reduced motion toggle
  const btnMotion = document.getElementById("btnMotion");
  btnMotion.addEventListener("click", () => {
    const pressed = btnMotion.getAttribute("aria-pressed") === "true";
    btnMotion.setAttribute("aria-pressed", String(!pressed));
    document.body.classList.toggle("reduce-motion", !pressed);
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
    if (e.key === "ArrowRight") goTo(current === total ? 1 : current + 1);
    if (e.key === "ArrowLeft" && current > 1) goTo(current - 1);
  });

  // --- SCENE 2: YOUR ITEM (Photos + Condition Questions -> 5,200 SP) ---
  document.getElementById("photoThumbs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-photo]");
    if (!btn) return;
    document.querySelectorAll("#photoThumbs .choice-btn").forEach((b) => b.classList.toggle("selected", b === btn));
    const mainArt = document.getElementById("pixelMainArt");
    mainArt.setAttribute("data-view", btn.dataset.photo);
    renderArt(mainArt.parentElement);
  });

  function updateSPReveal() {
    const allAnswered = condAnswers.screen && condAnswers.battery && condAnswers.func;
    const box = document.getElementById("spRevealBox");
    if (!allAnswered) return;

    estimatedSP = 5200;
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
        <span class="sp-guide" style="font-size:15px;">5,200 SP · Approximate value guide</span>
        <button class="btn-trade" id="btnContinueDiscover" type="button" style="padding:8px 16px;font-size:12.5px;">Browse matches →</button>
      </div>
      <div style="font-size:13px;color:var(--stone);">
        Based on your Pixel 6a (128GB) condition answers. This is a reference guide only—not cash, credit, or a guaranteed resale price.
      </div>`;
    document.getElementById("btnContinueDiscover").addEventListener("click", () => goTo(3));
  }

  document.querySelectorAll("[data-q]").forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-val]");
      if (!btn) return;
      const qKey = group.getAttribute("data-q");
      condAnswers[qKey] = btn.getAttribute("data-val");
      group.querySelectorAll(".choice-btn").forEach((b) => b.classList.toggle("selected", b === btn));
      updateSPReveal();
    });
  });

  // --- SCENE 3: DISCOVER (Marketplace + Sony 5.1 Detail View) ---
  const listings = [
    {
      id: "sony51",
      art: "sony51",
      title: "Sony 5.1 Home Theatre",
      cond: "Good condition",
      sp: "5,800 SP",
      wants: "Unlocked phone or mirrorless camera gear",
      owner: "Rohan S.",
      ps: "PS 96% · 14 trades",
      area: "Indiranagar (~1.6 km)",
      notes: "Subwoofer, center bar, 2 surround towers & receiver included. Clean sound, minor cabinet scuffs.",
      featured: true,
    },
    {
      id: "table",
      art: "table",
      title: "Mid-Century Walnut Side Table",
      cond: "Good · Minor patina",
      sp: "4,100 SP",
      wants: "Espresso grinder or studio lamp",
      owner: "Arjun K.",
      ps: "PS 92% · 9 trades",
      area: "Koramangala (~3.1 km)",
      notes: "Solid walnut veneer, 55 × 45 cm, sturdy tapered legs.",
      featured: false,
    },
    {
      id: "camera",
      art: "camera",
      title: "Fujifilm X-T30 Body",
      cond: "Very good · 4,200 shutter",
      sp: "6,400 SP",
      wants: "Tablet or home audio setup",
      owner: "Maya R.",
      ps: "PS 98% · 21 trades",
      area: "HSR Layout (~2.4 km)",
      notes: "Includes battery, charger, and body cap.",
      featured: false,
    },
    {
      id: "keyboard",
      art: "keyboard",
      title: "Keychron Q1 Mechanical",
      cond: "Like new · Box included",
      sp: "1,900 SP",
      wants: "Over-ear headphones or desk accessories",
      owner: "Kabir T.",
      ps: "PS 94% · 7 trades",
      area: "Jayanagar (~3.8 km)",
      notes: "Tactile switches, coiled USB-C cable.",
      featured: false,
    },
  ];
  let selectedId = "sony51";

  function renderDiscover() {
    const feed = document.getElementById("marketFeed");
    const detail = document.getElementById("marketDetail");

    feed.innerHTML = listings
      .map((it) => `
        <button class="market-row ${it.id === selectedId ? "active" : ""}" data-item="${it.id}" type="button" role="option" aria-selected="${it.id === selectedId}">
          <div class="market-thumb" data-art="${it.art}" data-bg="#EFE9DC"></div>
          <div>
            <div style="font-size:15.5px;font-weight:700;" class="display">${it.title}</div>
            <div style="font-size:12.5px;color:var(--stone);">${it.cond} · ${it.area}</div>
            <div style="font-size:12px;color:var(--purple-deep);margin-top:2px;">Wants: ${it.wants}</div>
          </div>
          <span class="sp-guide purple" style="font-size:11.5px;">${it.sp}</span>
        </button>`)
      .join("");

    const item = listings.find((x) => x.id === selectedId) || listings[0];
    detail.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <span class="mono" style="font-size:10.5px;color:var(--purple-deep);font-weight:700;">LISTING DETAIL · ${item.area.toUpperCase()}</span>
          <span class="sp-guide purple">${item.sp} · Approx. guide</span>
        </div>
        <div data-art="${item.art}" style="height:170px;background:#FFFFFF;border:1px solid var(--rule);margin-bottom:12px;"></div>
        <div class="display" style="font-size:23px;font-weight:700;margin-bottom:4px;">${item.title}</div>
        <div style="font-size:13.5px;color:var(--stone);margin-bottom:10px;"><strong>${item.cond}.</strong> ${item.notes}</div>
        <div style="padding:10px 12px;background:var(--purple-tint);border-left:3px solid var(--purple-deep);font-size:13px;margin-bottom:12px;">
          <strong>What ${item.owner} wants:</strong> ${item.wants}
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <span style="font-size:13px;font-weight:700;">Trader: ${item.owner}</span>
          <span class="ps-signal">${item.ps}</span>
        </div>
        <button class="btn-discover" id="btnMakeOfferFromDiscover" type="button" style="width:100%;">Make an offer →</button>
      </div>`;

    renderArt(feed);
    renderArt(detail);

    feed.querySelectorAll("[data-item]").forEach((row) => {
      row.addEventListener("click", () => {
        selectedId = row.dataset.item;
        renderDiscover();
      });
    });

    document.getElementById("btnMakeOfferFromDiscover").addEventListener("click", () => {
      goTo(4);
    });
  }
  renderDiscover();

  // --- SCENE 4: SP DIFFERENCE ---
  document.getElementById("btnDiffBack").addEventListener("click", () => goTo(3));
  document.getElementById("btnOfferAnyway").addEventListener("click", () => goTo(5));

  // --- SCENE 5: MAKE THE OFFER ---
  document.getElementById("btnSendOffer").addEventListener("click", () => {
    const lane = document.getElementById("offerLane");
    const packet = document.getElementById("offerPacket");
    const pipeLbl = document.getElementById("offerPipeLabel");
    const reply = document.getElementById("offerReplyPanel");

    lane.classList.add("sending");
    packet.textContent = "✓";
    pipeLbl.innerHTML = "OFFER<br/>SENT";
    offerSent = true;

    const showReply = () => {
      reply.innerHTML = `
        <div class="mono" style="font-size:10.5px;color:var(--green-bright);font-weight:700;margin-bottom:8px;">ROHAN ACCEPTED YOUR OFFER ✓</div>
        <div class="display" style="font-size:21px;font-style:italic;line-height:1.3;margin-bottom:14px;">
          “I've been needing a reliable Pixel phone—the 600 SP difference is totally fine with me. Let's trade!”
        </div>
        <button class="btn-trade" id="btnGoAgreeHandoff" type="button" style="background:var(--green-bright);color:var(--green-deep);border-color:var(--green-bright);">Agree on the handoff →</button>`;
      document.getElementById("btnGoAgreeHandoff").addEventListener("click", () => goTo(6));
    };

    const delay = document.body.classList.contains("reduce-motion") ? 0 : 420;
    setTimeout(showReply, delay);
  });

  // --- SCENE 6: AGREE ON HANDOFF ---
  document.getElementById("btnConfirmHandoff").addEventListener("click", () => {
    handoffConfirmed = true;
    const d = document.getElementById("handoffDate").value;
    const t = document.getElementById("handoffTime").value;
    const p = document.getElementById("handoffPlace").value;

    document.getElementById("handoffSummaryTitle").textContent = `${d} · ${t}`;
    document.getElementById("handoffSummaryBody").innerHTML =
      `<strong>Public Meetup Spot:</strong> ${p}<br/><br/>Both you and Rohan have confirmed the plan. Exact coordinates or personal home addresses are never needed.`;
    document.getElementById("handoffNextAction").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <span class="mono" style="color:var(--green-bright);font-weight:700;">BOTH PARTICIPANTS AGREED ✓</span>
        <button class="btn-ghost" id="btnCompleteTrade" type="button" style="padding:8px 16px;font-size:13px;">Complete the trade →</button>
      </div>`;
    document.getElementById("btnCompleteTrade").addEventListener("click", () => goTo(7));
  });

  // --- SCENE 7: COMPLETE THE TRADE (Exchange Animation + Replay) ---
  function triggerExchangeAnimation() {
    const arena = document.getElementById("exchangeArena");
    const leftLbl = document.getElementById("leftOwnerLabel");
    const rightLbl = document.getElementById("rightOwnerLabel");

    arena.classList.remove("exchanged");
    leftLbl.textContent = "YOU STARTED WITH";
    rightLbl.textContent = "ROHAN STARTED WITH";

    const run = () => {
      arena.classList.add("exchanged");
      leftLbl.textContent = "NOW WITH ROHAN ✓";
      rightLbl.textContent = "NOW YOURS ✓";
    };

    if (document.body.classList.contains("reduce-motion")) {
      run();
    } else {
      requestAnimationFrame(() => setTimeout(run, 180));
    }
  }

  document.getElementById("btnReplayAnim").addEventListener("click", triggerExchangeAnimation);
  document.getElementById("btnToRecap").addEventListener("click", () => goTo(8));

  // --- SCENE 9: REPLAY FROM START ---
  document.getElementById("btnReplayJourney").addEventListener("click", () => {
    // Reset interactive demo state cleanly for replay
    condAnswers = { screen: null, battery: null, func: null };
    document.querySelectorAll("[data-q] .choice-btn").forEach((b) => b.classList.remove("selected"));
    document.getElementById("spRevealBox").innerHTML =
      `<div class="mono" style="font-size:12px;color:var(--stone);" id="spPromptText">Answer all 3 condition questions to reveal your approximate SP guide.</div>`;
    document.getElementById("offerLane").classList.remove("sending");
    document.getElementById("offerPacket").textContent = "→";
    document.getElementById("offerPipeLabel").innerHTML = "READY TO<br/>SEND";
    document.getElementById("offerReplyPanel").innerHTML = `
      <div class="mono" style="font-size:10.5px;color:var(--purple-soft);font-weight:700;margin-bottom:8px;">ROHAN'S RESPONSE (SIMULATED)</div>
      <p style="font-size:15px;color:#EFEAF7;">Send your offer on the left to see if Rohan accepts your Pixel 6a despite the 600 SP difference.</p>`;
    goTo(1);
  });

  renderArt(document);
  const hashMatch = window.location.hash.match(/^#scene-(\d+)$/);
  goTo(hashMatch ? Number(hashMatch[1]) : 1);
})();
