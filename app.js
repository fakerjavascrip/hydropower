(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const formatMW = (n) => (n >= 10000 ? (n / 1000).toFixed(1) + " GW" : n.toLocaleString() + " MW");
  const formatGWh = (n) =>
    n >= 1000 ? (n / 1000).toFixed(1) + " TWh" : n.toLocaleString() + " GWh";

  function assetPath(rel) {
    if (!rel || /^https?:\/\//i.test(rel) || rel.startsWith("data:")) return rel;
    try {
      return new URL(rel, window.location.href).href;
    } catch {
      return rel;
    }
  }

  /**
   * 图片加载链：主图 → 维基原图 → 备用/远程图 → 本地兜底
   */
  function onImgError(img) {
    const step = Number(img.dataset.step || 0);
    if (step === 0 && /\/commons\/thumb\//.test(img.src)) {
      img.dataset.step = "1";
      img.src = img.src.replace(/\/commons\/thumb\/(.+)\/\d+px-[^/]+$/, "/commons/$1");
      return;
    }
    const altSrc = img.dataset.altSrc;
    if (step < 2 && altSrc && img.src !== altSrc) {
      img.dataset.step = "2";
      img.src = altSrc;
      return;
    }
    const fallback = img.dataset.fallback;
    if (fallback && img.src !== fallback) {
      img.dataset.step = "3";
      img.src = fallback;
      img.classList.add("img-fallback");
    }
  }

  const imgTag = (src, alt, className = "", altSrc = "", fallback = FALLBACK_STATION_IMAGE) => {
    const main = assetPath(src);
    const altResolved = altSrc ? assetPath(altSrc) : "";
    const fbResolved = assetPath(fallback || FALLBACK_STATION_IMAGE);
    const altAttr = altResolved ? ` data-alt-src="${altResolved}"` : "";
    const fbAttr = ` data-fallback="${fbResolved}"`;
    const err =
      "if(!this.dataset.err){this.dataset.err=1;var s=this.dataset.step||0;if(s==0&&/\\/commons\\/thumb\\//.test(this.src)){this.dataset.step=1;this.src=this.src.replace(/\\/commons\\/thumb\\/(.+)\\/\\d+px-[^/]+$/,'/commons/$1');return}var a=this.dataset.altSrc;if((s|0)<2&&a&&this.src!==a){this.dataset.step=2;this.src=a;return}var f=this.dataset.fallback;if(f&&this.src!==f){this.dataset.step=3;this.src=f;this.classList.add('img-fallback')}}";
    return `<img class="${className}" src="${main}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer"${altAttr}${fbAttr} onerror="${err}" />`;
  };

  function bindImageFallbacks(root = document) {
    $$("img[data-fallback]", root).forEach((img) => {
      if (img.dataset.bound) return;
      img.dataset.bound = "1";
      img.addEventListener("error", () => onImgError(img));
    });
  }

  function initStats() {
    $("#stat-stations").textContent = STATIONS.length;
    $("#stat-turbines").textContent = TURBINES.length;
    $("#stat-topics").textContent = SCIENCE_TOPICS.length;
  }

  function renderStations(filter = "all") {
    const grid = $("#station-grid");
    const list = STATIONS.filter((s) => filter === "all" || s.region === filter);
    grid.innerHTML = list
      .map(
        (s) => `
      <article class="station-card" data-id="${s.id}" tabindex="0" role="button" aria-label="查看${s.name}详情">
        ${imgTag(s.image, s.name, "station-card-img", s.imageFallback || "")}
        <div class="station-card-body">
          <div class="station-card-meta">
            <span class="badge badge-${s.region}">${s.region === "china" ? "国内" : "国际"}</span>
            <span class="badge" style="background:var(--accent-soft);color:var(--accent)">${s.country}</span>
          </div>
          <h3>${s.name}</h3>
          <p>${s.summary}</p>
          <div class="station-card-stats">
            <span>装机 <strong>${formatMW(s.capacityMW)}</strong></span>
            <span>投产 <strong>${s.year}</strong></span>
          </div>
        </div>
      </article>`
      )
      .join("");

    bindImageFallbacks(grid);

    $$(".station-card", grid).forEach((card) => {
      const open = () => openStationModal(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openStationModal(id) {
    const s = STATIONS.find((x) => x.id === id);
    if (!s) return;
    const modal = $("#station-modal");
    $("#modal-body").innerHTML = `
      ${imgTag(s.image, s.name, "", s.imageFallback || "")}
      <div class="modal-body-content">
        <div class="station-card-meta" style="margin-bottom:0.75rem">
          <span class="badge badge-${s.region}">${s.region === "china" ? "国内" : "国际"}</span>
          <span class="badge" style="background:var(--accent-soft);color:var(--accent)">${s.country}</span>
        </div>
        <h2 id="modal-title">${s.name}</h2>
        <p class="modal-location">${s.location} · ${s.river}</p>
        <p class="modal-summary">${s.summary}</p>
        <table class="compare-table" style="margin-top:1rem">
          <tr><th>装机容量</th><td>${formatMW(s.capacityMW)}</td></tr>
          <tr><th>年发电量</th><td>${formatGWh(s.annualGWh)}</td></tr>
          <tr><th>坝高</th><td>${s.damHeightM} m</td></tr>
          <tr><th>库容</th><td>${s.reservoirKm3} km³</td></tr>
          <tr><th>机组台数</th><td>${s.turbines}</td></tr>
          <tr><th>坝型</th><td>${s.type}</td></tr>
          <tr><th>投产年份</th><td>${s.year}</td></tr>
        </table>
        <ul class="modal-highlights">
          ${s.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>`;
    bindImageFallbacks($("#modal-body"));
    modal.showModal();
  }

  function fillCompareSelects() {
    const opts = STATIONS.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");
    $("#compare-a").innerHTML = opts;
    $("#compare-b").innerHTML = opts;
    $("#compare-a").value = STATIONS[0].id;
    $("#compare-b").value = STATIONS[1]?.id || STATIONS[0].id;
  }

  const compareFields = [
    { key: "capacityMW", label: "装机容量", fmt: formatMW, higherBetter: true },
    { key: "annualGWh", label: "年发电量", fmt: formatGWh, higherBetter: true },
    { key: "damHeightM", label: "坝高", fmt: (v) => v + " m", higherBetter: true },
    { key: "reservoirKm3", label: "库容", fmt: (v) => v + " km³", higherBetter: true },
    { key: "turbines", label: "机组台数", fmt: (v) => String(v), higherBetter: true },
    { key: "year", label: "投产年份", fmt: (v) => String(v), higherBetter: false },
    { key: "type", label: "坝型", fmt: (v) => v, higherBetter: null },
    { key: "river", label: "河流", fmt: (v) => v, higherBetter: null },
  ];

  function renderCompare() {
    const idA = $("#compare-a").value;
    const idB = $("#compare-b").value;
    const a = STATIONS.find((s) => s.id === idA);
    const b = STATIONS.find((s) => s.id === idB);
    if (!a || !b) return;

    const rows = compareFields
      .map((f) => {
        const va = a[f.key];
        const vb = b[f.key];
        let clsA = "";
        let clsB = "";
        if (f.higherBetter === true && va !== vb) {
          clsA = va > vb ? "better" : "";
          clsB = vb > va ? "better" : "";
        } else if (f.higherBetter === false && va !== vb) {
          clsA = va < vb ? "better" : "";
          clsB = vb < va ? "better" : "";
        }
        return `<tr>
          <th>${f.label}</th>
          <td class="${clsA}">${f.fmt(va)}</td>
        </tr>`;
      })
      .join("");

    const rowsB = compareFields
      .map((f) => {
        const va = a[f.key];
        const vb = b[f.key];
        let clsB = "";
        if (f.higherBetter === true && va !== vb) clsB = vb > va ? "better" : "";
        else if (f.higherBetter === false && va !== vb) clsB = vb < va ? "better" : "";
        return `<tr><th>${f.label}</th><td class="${clsB}">${f.fmt(b[f.key])}</td></tr>`;
      })
      .join("");

    let summary = "";
    if (idA === idB) {
      summary = "请选择两座不同的水电站进行对比。";
    } else {
      const capDiff = ((a.capacityMW - b.capacityMW) / b.capacityMW) * 100;
      const leader =
        a.capacityMW >= b.capacityMW
          ? `<strong>${a.name}</strong> 装机容量更大`
          : `<strong>${b.name}</strong> 装机容量更大`;
      summary = `${leader}（相差约 ${Math.abs(capDiff).toFixed(0)}%）。年发电量、坝高与库容等差异请见下表，绿色数值表示该项更优。`;
    }

    $("#compare-panel").innerHTML = `
      <div class="compare-card">
        ${imgTag(a.image, a.name, "", a.imageFallback || "")}
        <div class="compare-card-inner">
          <h3>${a.name}</h3>
          <p class="location">${a.country} · ${a.location}</p>
          <table class="compare-table">${rows}</table>
        </div>
      </div>
      <div class="compare-vs">VS</div>
      <div class="compare-card">
        ${imgTag(b.image, b.name, "", b.imageFallback || "")}
        <div class="compare-card-inner">
          <h3>${b.name}</h3>
          <p class="location">${b.country} · ${b.location}</p>
          <table class="compare-table">${rowsB}</table>
        </div>
      </div>
      <p class="compare-summary">${summary}</p>`;
    bindImageFallbacks($("#compare-panel"));
  }

  function renderTurbines() {
    $("#turbine-grid").innerHTML = TURBINES.map(
      (t) => `
      <article class="turbine-card">
        <div class="turbine-card-img-wrap">
          ${imgTag(t.image, t.name, "", t.imageRemote || t.imageFallback || "", t.imageFallback || t.image || "images/turbine-francis.svg")}
        </div>
        <div class="turbine-card-body">
          <h3>${t.name}</h3>
          <dl class="turbine-meta">
            <dt>适用水头</dt><dd>${t.headRange}</dd>
            <dt>流量特点</dt><dd>${t.flow}</dd>
            <dt>典型效率</dt><dd>${t.efficiency}</dd>
          </dl>
          <p><strong style="color:var(--text)">原理：</strong>${t.principle}</p>
          <p style="margin-top:0.75rem"><strong style="color:var(--text)">应用：</strong>${t.application}</p>
          <div class="turbine-tags">
            ${t.pros.map((p) => `<span class="turbine-tag">${p}</span>`).join("")}
            ${t.cons.map((c) => `<span class="turbine-tag warn">${c}</span>`).join("")}
          </div>
        </div>
      </article>`
    ).join("");
    bindImageFallbacks($("#turbine-grid"));
  }

  function renderScience(activeId = SCIENCE_TOPICS[0].id) {
    $("#science-nav").innerHTML = SCIENCE_TOPICS.map(
      (t) =>
        `<button type="button" class="science-nav-btn ${t.id === activeId ? "active" : ""}" data-id="${t.id}">
          ${t.icon} ${t.title}
        </button>`
    ).join("");

    const topic = SCIENCE_TOPICS.find((t) => t.id === activeId) || SCIENCE_TOPICS[0];
    $("#science-content").innerHTML = `<h3>${topic.icon} ${topic.title}</h3>${topic.content}`;

    $$(".science-nav-btn", $("#science-nav")).forEach((btn) => {
      btn.addEventListener("click", () => renderScience(btn.dataset.id));
    });
  }

  function initFilters() {
    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderStations(btn.dataset.filter);
      });
    });
  }

  function initNav() {
    const toggle = $(".nav-toggle");
    const links = $(".nav-links");
    toggle?.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    $$(".nav-links a").forEach((a) => {
      a.addEventListener("click", () => links.classList.remove("open"));
    });
  }

  function initModal() {
    const modal = $("#station-modal");
    $(".modal-close")?.addEventListener("click", () => modal.close());
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }

  function initCompare() {
    fillCompareSelects();
    renderCompare();
    $("#compare-a").addEventListener("change", renderCompare);
    $("#compare-b").addEventListener("change", renderCompare);
    $("#swap-btn").addEventListener("click", () => {
      const a = $("#compare-a");
      const b = $("#compare-b");
      const tmp = a.value;
      a.value = b.value;
      b.value = tmp;
      renderCompare();
    });
  }

  initStats();
  renderStations();
  renderTurbines();
  renderScience();
  initFilters();
  initNav();
  initModal();
  initCompare();
})();
