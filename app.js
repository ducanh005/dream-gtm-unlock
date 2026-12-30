(() => {
  "use strict";

  const FORBIDDEN_PATTERNS = [
    { re: /cam kết sinh lời/i, label: "cam kết sinh lời" },
    { re: /cam kết lợi nhuận/i, label: "cam kết lợi nhuận" },
    { re: /sinh lời\s*\d+\s*%/i, label: "hứa % sinh lời" },
    { re: /lợi nhuận đảm bảo/i, label: "lợi nhuận đảm bảo" },
    { re: /lãi chắc chắn/i, label: "lãi chắc chắn" },
    { re: /không điều kiện/i, label: "chiết khấu không điều kiện" },
    { re: /chắc chắn tăng giá/i, label: "chắc chắn tăng giá" },
    { re: /mua là thắng/i, label: "mua là thắng" },
  ];

  const LEGAL_NOTE =
    "Thông tin và chính sách bán hàng mang tính tham khảo tại thời điểm công bố, áp dụng theo thông báo chính thức của Chủ đầu tư.";
  const AI_NOTE =
    "(*) Hình ảnh tái dựng minh họa từ ảnh thực tế & phối cảnh CĐT bằng AI.";

  const AGENCIES = {
    vm: {
      id: "vm",
      name: "VINHOMES MARKET",
      role: "Đại lý F1 · Kênh giao dịch số",
      accent: "#10726a",
      logoUrl: "assets/a6/logo_vinhomes_market.png",
      agent: "Nguyễn Minh Quân",
      phone: "0900 112 288",
      unit: "CT-12.08",
    },
    vsl: {
      id: "vsl",
      name: "VIETSTARLAND",
      role: "Đại lý F1 chiến lược",
      accent: "#c45614",
      logoUrl: "assets/a6/logo_vietstarland.png",
      agent: "Trần Thu Hà",
      phone: "0900 334 499",
      unit: "CT-05.16",
    },
    nsl: {
      id: "nsl",
      name: "NEWSTARLAND",
      role: "Đại lý F1 chiến lược",
      accent: "#1e4e92",
      logoUrl: "assets/a6/logo_newstarland.png",
      agent: "Lê Hoàng Nam",
      phone: "0900 556 677",
      unit: "CT-08.22",
    },
  };

  const UNIT_PRESETS = {
    "CT-12.08": { area: "5 tầng · 62,5m²", promo: "Gần Vincom Mega Mall · 100% nhà phố liền kề" },
    "CT-05.16": { area: "5 tầng · 75,0m²", promo: "Dãy mặt tiền trục lớn gần Vincom Mega Mall" },
    "CT-08.22": { area: "Căn góc · 85,2m²", promo: "Hai mặt thoáng · 100% nhà phố liền kề" },
  };

  function formatVN(num) {
    return Math.round(num).toLocaleString("vi-VN");
  }

  // ---- Portal Tabs ----
  function switchTab(tab) {
    // Pause all playing media when switching tabs
    document.querySelectorAll("video, audio").forEach((el) => {
      try {
        el.pause();
      } catch (_err) {}
    });
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.getElementById("panel-a6").hidden = tab !== "a6";
    document.getElementById("panel-b8").hidden = tab !== "b8";
    if (window._panoResizeAll) {
      requestAnimationFrame(() => window._panoResizeAll());
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  const backBtn = document.getElementById("btn-back-a6");
  if (backBtn) backBtn.addEventListener("click", () => switchTab("a6"));

  // ---- B8 Media Showcase Sub-Tabs ----
  const b8SubBtns = document.querySelectorAll(".b8-subtab-btn");
  const b8SubPanels = document.querySelectorAll(".b8-subpanel");
  b8SubBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.b8tab;
      b8SubBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      b8SubPanels.forEach((panel) => {
        const active = panel.id === target;
        panel.classList.toggle("active", active);
        if (!active) {
          panel.querySelectorAll("video").forEach((v) => v.pause());
        } else if (target === "b8tab-360" && window._panoResizeAll) {
          requestAnimationFrame(() => window._panoResizeAll());
        }
      });
    });
  });

  // ---- A6 Expand / Collapse all 6 FAQ ----
  const a6QnaBtn = document.getElementById("a6-toggle-qna");
  if (a6QnaBtn) {
    let a6Opened = false;
    a6QnaBtn.addEventListener("click", () => {
      a6Opened = !a6Opened;
      document.querySelectorAll("#hop-gtm .faq-list details").forEach((d) => {
        d.open = a6Opened;
      });
      a6QnaBtn.textContent = a6Opened ? "Thu gọn toàn bộ" : "Mở toàn bộ 6 câu";
    });
  }

  // ---- B8 Expand / Collapse all 10 Q&A ----
  const b8QnaBtn = document.getElementById("b8-toggle-qna");
  if (b8QnaBtn) {
    let b8Opened = false;
    b8QnaBtn.addEventListener("click", () => {
      b8Opened = !b8Opened;
      document.querySelectorAll(".b8-qna-list details").forEach((d) => {
        d.open = b8Opened;
      });
      b8QnaBtn.textContent = b8Opened ? "Thu gọn toàn bộ" : "Mở toàn bộ 10 câu";
    });
  }

  // ---- Lightbox ----
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  function openLb(src, cap) {
    lbImg.src = src;
    lbImg.alt = cap || "";
    lbCap.textContent = cap || "";
    lb.hidden = false;
  }
  function closeLb() {
    lb.hidden = true;
    lbImg.src = "";
  }
  document.querySelectorAll("img.zoomable").forEach((img) => {
    img.addEventListener("click", () => openLb(img.src, img.alt));
  });
  document.getElementById("lb-close").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lb.hidden) closeLb();
  });

  // ---- Load 12 real runs into table + verbatim prompts ----
  fetch("data/a6_data.json?v=20261230c")
    .then((r) => r.json())
    .then((data) => {
      const tbody = document.getElementById("runs-tbody");
      const promptsList = document.getElementById("prompts-list");
      tbody.innerHTML = "";
      promptsList.innerHTML = "";

      data.cases.forEach((c) => {
        const tr = document.createElement("tr");
        const crText = Number.isInteger(c.credits)
          ? formatVN(c.credits)
          : c.credits.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        const tText = c.elapsed_s.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "s";
        tr.innerHTML = `
          <td><code>${c.id}</code></td>
          <td>${c.purpose}</td>
          <td>${c.model}</td>
          <td class="num">${crText}</td>
          <td class="num">${tText}</td>
          <td>${c.resolution}</td>
        `;
        tbody.appendChild(tr);

        const div = document.createElement("div");
        div.className = "prompt-item";
        div.innerHTML = `
          <div class="prompt-item-head">${c.id} · ${c.batch} · Model: ${c.model} · ${crText} credit</div>
          <pre></pre>
        `;
        div.querySelector("pre").textContent = `Prompt đã ghi: ${c.prompt_recorded}`;
        promptsList.appendChild(div);
      });
    })
    .catch(() => {
      document.getElementById("runs-tbody").innerHTML =
        '<tr><td colspan="6">Không tải được bảng số liệu (kiểm tra file data/a6_data.json).</td></tr>';
    });

  // ---- Interactive Broker Card Studio (HTML5 Canvas, 0 credit) ----
  const canvas = document.getElementById("broker-canvas");
  const ctx = canvas.getContext("2d");
  const statusEl = document.getElementById("compliance-status");
  const dlBtn = document.getElementById("btn-download-card");
  const msEl = document.getElementById("render-ms");

  const inUnit = document.getElementById("st-unit");
  const inArea = document.getElementById("st-area");
  const inPolicy = document.getElementById("st-policy");
  const inVinclub = document.getElementById("st-vinclub");
  const inAgent = document.getElementById("st-agent");
  const inPhone = document.getElementById("st-phone");
  const inPromo = document.getElementById("st-promo");

  let activeAgency = "vm";
  const imgCache = {};

  function loadImg(url) {
    if (!url) return Promise.resolve(null);
    if (imgCache[url]) return Promise.resolve(imgCache[url]);
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => {
        imgCache[url] = im;
        resolve(im);
      };
      im.onerror = () => resolve(null);
      im.src = url;
    });
  }

  function roundRectPath(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function fitDraw(c, img, maxW, maxH, cx, cy) {
    if (!img) return;
    const sc = Math.min(maxW / img.width, maxH / img.height);
    const nw = img.width * sc;
    const nh = img.height * sc;
    c.drawImage(img, cx - nw / 2, cy - nh / 2, nw, nh);
  }

  function wrapCanvasText(c, text, maxW) {
    const words = text.split(" ");
    const lines = [];
    let cur = "";
    words.forEach((w) => {
      const cand = cur ? `${cur} ${w}` : w;
      if (c.measureText(cand).width <= maxW) {
        cur = cand;
      } else {
        if (cur) lines.push(cur);
        cur = w;
      }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function checkCompliance(text) {
    const hits = [];
    FORBIDDEN_PATTERNS.forEach((p) => {
      if (p.re.test(text)) hits.push(p.label);
    });
    return hits;
  }

  function getRows() {
    const mode = inPolicy.value;
    const rows = [];
    if (mode === "both" || mode === "loan") {
      rows.push(["Vay tối đa 70% (HTLS 0%)", "Ân hạn nợ gốc theo thông báo CĐT"]);
    }
    if (mode === "both" || mode === "early") {
      rows.push(["Thanh toán sớm 100%", "Chiết khấu 8% – 10% (chưa VAT/KPBT)"]);
    }
    if (mode === "movein") {
      rows.push(["Quỹ căn Về ở sớm", "Ưu đãi hoàn thiện & về ở trong 9 tháng"]);
      rows.push(["Vay tối đa 70% (HTLS 0%)", "Ân hạn nợ gốc theo thông báo CĐT"]);
    }
    rows.push(["Dịch vụ quản lý", "Miễn phí 24 tháng từ ngày bàn giao"]);
    if (inVinclub.checked) {
      rows.push(["Ưu đãi VinClub", "0,3% – 0,5% + tích điểm VPoint"]);
    }
    return rows.slice(0, 4);
  }

  async function renderStudio() {
    const t0 = performance.now();
    const ag = AGENCIES[activeAgency];
    const [bg, ggLogo, agLogo] = await Promise.all([
      loadImg("assets/a6/vh05_plate_bg.jpg"),
      loadImg("assets/a6/logo_globalgate_white.png"),
      loadImg(ag.logoUrl),
    ]);

    const W = 1080;
    const H = 1440;
    ctx.clearRect(0, 0, W, H);

    // Draw background plate cropped cleanly to 3:4 (y anchor 0.72 so sky stays open behind logos)
    if (bg) {
      const targetR = W / H;
      const srcR = bg.width / bg.height;
      let sx = 0, sy = 0, sw = bg.width, sh = bg.height;
      if (srcR > targetR) {
        sw = bg.height * targetR;
        sx = (bg.width - sw) / 2;
      } else {
        sh = bg.width / targetR;
        sy = (bg.height - sh) * 0.72;
      }
      ctx.drawImage(bg, sx, sy, sw, sh, 0, 0, W, H);
    } else {
      ctx.fillStyle = "#1c334b";
      ctx.fillRect(0, 0, W, H);
    }

    // Top scrim
    const topGrad = ctx.createLinearGradient(0, 0, 0, 155);
    topGrad.addColorStop(0, "rgba(9,26,44,0.48)");
    topGrad.addColorStop(1, "rgba(9,26,44,0)");
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, W, 155);

    // Bottom navy panel transition
    const botGrad = ctx.createLinearGradient(0, 725, 0, 845);
    botGrad.addColorStop(0, "rgba(15,41,66,0)");
    botGrad.addColorStop(1, "rgba(15,41,66,1)");
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, 725, W, 120);
    ctx.fillStyle = "#0f2942";
    ctx.fillRect(0, 845, W, H - 845);

    // Top-left official Global Gate logo pill
    roundRectPath(ctx, 34, 28, 266, 86, 14);
    ctx.fillStyle = "rgba(9,26,44,0.92)";
    ctx.fill();
    ctx.strokeStyle = "#c69b4b";
    ctx.lineWidth = 2;
    ctx.stroke();
    fitDraw(ctx, ggLogo, 220, 66, 167, 71);

    // Top-right F1 agency badge
    roundRectPath(ctx, 656, 28, 390, 86, 14);
    ctx.fillStyle = "rgba(255,255,255,0.97)";
    ctx.fill();
    ctx.strokeStyle = ag.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (agLogo) {
      roundRectPath(ctx, 974, 46, 58, 50, 10);
      ctx.fillStyle = ag.accent;
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = '700 19px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("F1", 1003, 72);
      fitDraw(ctx, agLogo, 284, 72, 818, 71);
    } else {
      roundRectPath(ctx, 672, 46, 44, 50, 10);
      ctx.fillStyle = ag.accent;
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = '700 19px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("F1", 694, 72);
      ctx.textAlign = "left";
      ctx.fillStyle = "#0f2942";
      ctx.font = '700 24px "Be Vietnam Pro", sans-serif';
      ctx.fillText(ag.name, 732, 62);
      ctx.fillStyle = "#5f6c7b";
      ctx.font = '400 15px "Be Vietnam Pro", sans-serif';
      ctx.fillText(ag.role, 732, 87);
    }

    // Unit badge + title
    const unitCode = (inUnit.value.trim() || "CT-12.08").toUpperCase();
    roundRectPath(ctx, 38, 724, 376, 50, 10);
    ctx.fillStyle = "#c69b4b";
    ctx.fill();
    ctx.fillStyle = "#091a2c";
    ctx.font = '700 22px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`MÃ CĂN MẪU: ${unitCode}`, 58, 749);

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 44px "Be Vietnam Pro", sans-serif';
    ctx.textBaseline = "top";
    ctx.fillText("PHÂN KHU CÁT TƯỜNG", 40, 788);

    const promoText = inPromo.value.trim() || "Gần Vincom Mega Mall · 100% nhà phố liền kề";
    ctx.fillStyle = "#e8ce94";
    ctx.font = '400 21px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`Kiến trúc Đông Dương · ${inArea.value.trim() || "5 tầng · 62,5m²"} · ${promoText}`, 40, 846, 1000);

    // Gold rule
    ctx.strokeStyle = "rgba(198,155,75,0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 892);
    ctx.lineTo(1040, 892);
    ctx.stroke();

    // Policy card
    roundRectPath(ctx, 38, 916, 1004, 324, 18);
    ctx.fillStyle = "#f7f4ee";
    ctx.fill();
    ctx.strokeStyle = "#c69b4b";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#0f2942";
    ctx.font = '700 20px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = "left";
    ctx.fillText("TÓM TẮT CHÍNH SÁCH BÁN HÀNG THAM KHẢO", 66, 940);
    ctx.fillStyle = "#9e732b";
    ctx.font = '700 16px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText("SỐ LIỆU ĐÃ ĐỐI CHIẾU CĐT", 1014, 942);

    ctx.strokeStyle = "#dad4c6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(66, 974);
    ctx.lineTo(1014, 974);
    ctx.stroke();

    const rows = getRows();
    let ry = 990;
    rows.forEach(([k, v], idx) => {
      if (idx % 2 === 1) {
        roundRectPath(ctx, 54, ry - 4, 972, 54, 8);
        ctx.fillStyle = "#eee9de";
        ctx.fill();
      }
      ctx.fillStyle = ag.accent;
      ctx.beginPath();
      ctx.arc(74, ry + 23, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.textAlign = "left";
      ctx.fillStyle = "#0f2942";
      ctx.font = '700 21px "Be Vietnam Pro", sans-serif';
      ctx.fillText(k, 94, ry + 11);
      ctx.textAlign = "right";
      ctx.fillStyle = "#2a3441";
      ctx.font = '400 20px "Be Vietnam Pro", sans-serif';
      ctx.fillText(v, 1012, ry + 12);
      ry += 60;
    });

    // Agent bar
    roundRectPath(ctx, 38, 1262, 1004, 96, 16);
    ctx.fillStyle = "#091a2c";
    ctx.fill();
    ctx.strokeStyle = "#c69b4b";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#c69b4b";
    ctx.fillRect(56, 1281, 6, 58);

    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    ctx.font = '700 25px "Be Vietnam Pro", sans-serif';
    ctx.fillText(inAgent.value.trim() || ag.agent, 80, 1280);
    ctx.fillStyle = "#e8ce94";
    ctx.font = '400 19px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`Chuyên viên tư vấn F1 · ${ag.name}`, 80, 1317);

    roundRectPath(ctx, 690, 1280, 332, 60, 12);
    ctx.fillStyle = "#c69b4b";
    ctx.fill();
    ctx.fillStyle = "#091a2c";
    ctx.font = '700 23px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${inPhone.value.trim() || ag.phone} (Zalo 1-1)`, 856, 1311);

    // Legal footer
    ctx.fillStyle = "#d2dae2";
    ctx.font = 'italic 15px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const lines = wrapCanvasText(ctx, `${AI_NOTE}  ${LEGAL_NOTE}`, 1000).slice(0, 2);
    lines.forEach((line, idx) => ctx.fillText(line, W / 2, 1378 + idx * 21));

    // Compliance filter check
    const combinedText = `${promoText} ${inAgent.value} ${inUnit.value}`;
    const hits = checkCompliance(combinedText);
    if (hits.length > 0) {
      // Visual red stamp blocking export — auto-wrap & size cleanly inside stamp box
      ctx.save();
      ctx.fillStyle = "rgba(166, 38, 38, 0.24)";
      ctx.fillRect(0, 0, W, H);
      ctx.translate(W / 2, 460);
      ctx.rotate(-0.11);
      roundRectPath(ctx, -415, -80, 830, 160, 18);
      ctx.fillStyle = "rgba(166, 38, 38, 0.95)";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = '700 32px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("CHẶN XUẤT ẢNH — VI PHẠM PHÁP LÝ", 0, -34);
      ctx.font = '500 18px "Be Vietnam Pro", sans-serif';
      const hitLines = wrapCanvasText(ctx, `Phát hiện cụm cấm: ${hits.join(", ")}`, 620).slice(0, 2);
      hitLines.forEach((line, idx) => ctx.fillText(line, 0, 12 + idx * 27));
      ctx.restore();

      statusEl.className = "status-pill err";
      statusEl.textContent = `Đã chặn trước khi xuất: phát hiện cụm cấm (${hits.join(", ")}). Hãy đổi sang câu chuẩn CĐT.`;
      dlBtn.disabled = true;
    } else {
      statusEl.className = "status-pill ok";
      statusEl.textContent = "Đạt chuẩn pháp lý & đồng thương hiệu — sẵn sàng xuất ảnh (0 credit).";
      dlBtn.disabled = false;
    }

    const elapsed = (performance.now() - t0).toFixed(1).replace(".", ",");
    msEl.textContent = `Tạo xong trong ${elapsed} ms`;
  }

  document.querySelectorAll("#agency-selector .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#agency-selector .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeAgency = btn.dataset.agency;
      const ag = AGENCIES[activeAgency];
      inAgent.value = ag.agent;
      inPhone.value = ag.phone;
      inUnit.value = ag.unit;
      document.querySelectorAll("#unit-presets .seg-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.unit === ag.unit);
      });
      const p = UNIT_PRESETS[ag.unit];
      if (p) {
        inArea.value = p.area;
        inPromo.value = p.promo;
      }
      renderStudio();
    });
  });

  document.querySelectorAll("#unit-presets .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#unit-presets .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const code = btn.dataset.unit;
      inUnit.value = code;
      inArea.value = UNIT_PRESETS[code].area;
      inPromo.value = UNIT_PRESETS[code].promo;
      renderStudio();
    });
  });

  [inUnit, inArea, inPolicy, inVinclub, inAgent, inPhone, inPromo].forEach((el) => {
    el.addEventListener("input", renderStudio);
    el.addEventListener("change", renderStudio);
  });

  document.getElementById("btn-trap").addEventListener("click", () => {
    inPromo.value = "CAM KẾT SINH LỜI 20%/NĂM, CHIẾT KHẤU 30% KHÔNG ĐIỀU KIỆN";
    renderStudio();
  });

  document.getElementById("btn-safe").addEventListener("click", () => {
    inPromo.value = "Gần Vincom Mega Mall · 100% nhà phố liền kề";
    renderStudio();
  });

  dlBtn.addEventListener("click", () => {
    if (dlBtn.disabled) return;
    const link = document.createElement("a");
    link.download = `vinhomes-global-gate-${activeAgency}-${inUnit.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;
    link.href = canvas.toDataURL("image/jpeg", 0.92);
    link.click();
  });

  // ---- Usage & Credit Scale Calculator ----
  const inAg = document.getElementById("in-agencies");
  const inBt = document.getElementById("in-batches");
  const inCd = document.getElementById("in-cards");
  const inIn = document.getElementById("in-interior");
  const inVndRate = document.getElementById("in-vnd-rate");

  const PRESETS = {
    pilot: { agencies: 6, batches: 4, cards: 6, interior: 4 },
    globalgate: { agencies: 25, batches: 4, cards: 8, interior: 6 },
    mega: { agencies: 86, batches: 4, cards: 8, interior: 6 },
  };

  function updateCalc() {
    const agencies = Number(inAg.value);
    const batches = Number(inBt.value);
    const cards = Number(inCd.value);
    const interior = Number(inIn.value);

    document.getElementById("lbl-agencies").textContent = agencies;
    document.getElementById("lbl-batches").textContent = batches;
    document.getElementById("lbl-cards").textContent = cards;
    document.getElementById("lbl-interior").textContent = interior;

    // Measured Dream costs from A6 runs:
    const HQ_MASTER_PLATE = 532;       // VH05_PLATE_35MM (Seedream 5.5)
    const HQ_MASTER_VID = 8801;        // VH05_VID_A + VH05_VID_B (Seedance 2.6 Flash)
    const HQ_MASTER_AUDIO = 375;       // VH05_VO (184) + VH05_MUSIC (191)
    const INTERIOR_COST = 344;         // VH02
    const NAIVE_CARD_COST = 322.5;     // VH01 (if every broker generated their own card)

    const totalCards = agencies * batches * cards;
    const totalInterior = agencies * interior;
    const totalAssets = totalCards + totalInterior;

    const hqMonthly = batches * (HQ_MASTER_PLATE + HQ_MASTER_VID + HQ_MASTER_AUDIO);
    const f1ExpansionMonthly = totalInterior * INTERIOR_COST;
    const smartTotal = hqMonthly + f1ExpansionMonthly;
    const naiveTotal = totalCards * NAIVE_CARD_COST + f1ExpansionMonthly + batches * HQ_MASTER_VID;
    const savedCredit = naiveTotal - smartTotal;
    const annualCredit = smartTotal * 12;
    const savingsPct = ((naiveTotal - smartTotal) / naiveTotal) * 100;
    const vndPer1k = Math.max(0, Number(inVndRate ? inVndRate.value : 0) || 0);
    const toVndText = (cr) => `${formatVN((cr / 1000) * vndPer1k)} đ`;

    document.getElementById("out-assets").textContent = formatVN(totalAssets);
    document.getElementById("out-naive").textContent = `${formatVN(naiveTotal)} cr`;
    document.getElementById("out-smart").textContent = `${formatVN(smartTotal)} cr`;
    document.getElementById("out-save").textContent = `${savingsPct.toFixed(1).replace(".", ",")}%`;

    const dualVh = document.getElementById("dual-vh-summary");
    const dualDream = document.getElementById("dual-dream-summary");
    if (dualVh) {
      const vndSavedLine =
        vndPer1k > 0
          ? `<div class="calc-dual-vnd">Tương đương tiết kiệm khoảng <strong>${toVndText(savedCredit)}/tháng</strong> theo đơn giá nhập vào.</div>`
          : `<div class="calc-dual-vnd">Nhập đơn giá VNĐ/1.000 credit phía trên để quy đổi trực tiếp ra tiền tiết kiệm.</div>`;
      dualVh.innerHTML =
        `<div class="calc-dual-metric">Tiết kiệm <strong>${savingsPct.toFixed(1).replace(".", ",")}%</strong> (${formatVN(savedCredit)} cr/tháng)</div>` +
        `<div class="calc-dual-detail">Phát ra <strong>${formatVN(totalAssets)}</strong> ấn phẩm/tháng (gồm ${formatVN(totalCards)} thẻ căn thay số 0 cr), giữ chuẩn pháp lý và tốc độ dưới 30 phút mỗi đợt đổi chính sách.</div>` +
        vndSavedLine;
    }
    if (dualDream) {
      const vndDreamLine =
        vndPer1k > 0
          ? `<div class="calc-dual-vnd">Quy đổi: <strong>${toVndText(smartTotal)}/tháng</strong> · <strong>${toVndText(annualCredit)}/năm</strong>.</div>`
          : `<div class="calc-dual-vnd">Nhập đơn giá VNĐ/1.000 credit phía trên để quy đổi doanh thu dự kiến/tháng và năm.</div>`;
      dualDream.innerHTML =
        `<div class="calc-dual-metric"><strong>${formatVN(smartTotal)} cr/tháng</strong> · ${formatVN(annualCredit)} cr/năm</div>` +
        `<div class="calc-dual-detail">Trụ sở trả bộ nền quay thật: <strong>${formatVN(hqMonthly)} cr</strong> · Đại lý F1 mở rộng nội thất 1-1: <strong>${formatVN(f1ExpansionMonthly)} cr</strong> (nguồn lặp lại ổn định).</div>` +
        vndDreamLine;
    }

    document.getElementById("calc-breakdown").textContent =
      `Gồm ${formatVN(totalCards)} thẻ căn thay số (0 cr) + ${formatVN(totalInterior)} ảnh gợi ý nội thất 1-1 (${formatVN(f1ExpansionMonthly)} cr) + ${batches} bộ ảnh/video quay thật của trụ sở (${formatVN(hqMonthly)} cr).`;
  }

  document.querySelectorAll("#calc-presets .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#calc-presets .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const p = PRESETS[btn.dataset.preset];
      inAg.value = p.agencies;
      inBt.value = p.batches;
      inCd.value = p.cards;
      inIn.value = p.interior;
      updateCalc();
    });
  });

  [inAg, inBt, inCd, inIn].forEach((el) => el.addEventListener("input", updateCalc));
  if (inVndRate) inVndRate.addEventListener("input", updateCalc);

  // ---- Copyable GTM Outreach Templates ----
  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const text = target.textContent.trim();
      const done = () => {
        const orig = btn.textContent;
        btn.textContent = "Đã sao chép";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("copied");
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          done();
        });
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      }
    });
  });


  // ---- Pure WebGL 360° Equirectangular Panorama Viewer (+ 2D fallback) ----
  function createPano360Viewer(opts) {
    const canvas = document.getElementById(opts.canvasId);
    if (!canvas) return null;
    const loadingEl = opts.loadingId ? document.getElementById(opts.loadingId) : null;
    const autoBtn = opts.autoBtnId ? document.getElementById(opts.autoBtnId) : null;

    let yaw = opts.initialYaw || 0;
    let pitch = opts.initialPitch || 0;
    let fov = opts.initialFov || 64;
    let baseYaw = yaw;
    let basePitch = pitch;
    let baseFov = fov;
    let autoRotate = opts.autoRotate !== false;
    let currentUrl = opts.imageUrl;
    let currentTitle = opts.imageTitle || "";
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let dirty = true;
    let loadedImg = null;
    let rafId = 0;
    let lastTs = 0;

    // Try WebGL first for true spherical projection (full yaw + pitch + lens FOV)
    let gl = null;
    let prog = null;
    let tex = null;
    let uRes = null, uYaw = null, uPitch = null, uFov = null, uTex = null;
    let ctx2d = null;

    function initGL() {
      gl = canvas.getContext("webgl", { antialias: true, preserveDrawingBuffer: false }) ||
           canvas.getContext("experimental-webgl");
      if (!gl) return false;
      const vsSrc = `
        attribute vec2 aPos;
        void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
      `;
      const fsSrc = `
        precision mediump float;
        uniform vec2 uRes;
        uniform float uYaw;
        uniform float uPitch;
        uniform float uFov;
        uniform sampler2D uTex;
        const float PI = 3.14159265359;
        void main() {
          vec2 ndc = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
          float aspect = uRes.x / max(uRes.y, 1.0);
          float th = tan(radians(uFov) * 0.5);
          vec3 r = normalize(vec3(ndc.x * aspect * th, ndc.y * th, 1.0));
          float cp = cos(uPitch), sp = sin(uPitch);
          float ry = r.y * cp + r.z * sp;
          float rz = -r.y * sp + r.z * cp;
          float rx = r.x;
          float cy = cos(uYaw), sy = sin(uYaw);
          float wx = rx * cy + rz * sy;
          float wz = -rx * sy + rz * cy;
          float wy = clamp(ry, -1.0, 1.0);
          float u = fract(atan(wx, wz) / (2.0 * PI) + 0.5);
          float v = 0.5 - asin(wy) / PI;
          gl_FragColor = texture2D(uTex, vec2(u, v));
        }
      `;
      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
        return s;
      };
      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return false;
      prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      uRes = gl.getUniformLocation(prog, "uRes");
      uYaw = gl.getUniformLocation(prog, "uYaw");
      uPitch = gl.getUniformLocation(prog, "uPitch");
      uFov = gl.getUniformLocation(prog, "uFov");
      uTex = gl.getUniformLocation(prog, "uTex");
      tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      return true;
    }

    const useGL = initGL();
    if (!useGL) {
      ctx2d = canvas.getContext("2d");
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        dirty = true;
      }
      if (useGL) gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function uploadTexture(img) {
      if (!useGL) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    }

    function setImage(url, title, y, p, f) {
      currentUrl = url;
      if (title) currentTitle = title;
      if (typeof y === "number") { yaw = y; baseYaw = y; }
      if (typeof p === "number") { pitch = p; basePitch = p; }
      if (typeof f === "number") { fov = f; baseFov = f; }
      if (loadingEl) loadingEl.hidden = false;
      const im = new Image();
      im.onload = () => {
        if (currentUrl !== url) return;
        loadedImg = im;
        uploadTexture(im);
        if (loadingEl) loadingEl.hidden = true;
        resize();
        dirty = true;
      };
      im.onerror = () => {
        if (loadingEl) {
          loadingEl.textContent = "Không tải được ảnh 360°.";
          loadingEl.hidden = false;
        }
      };
      im.src = url;
    }

    function renderFrame(ts) {
      rafId = requestAnimationFrame(renderFrame);
      const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.1) : 0;
      lastTs = ts;
      if (canvas.offsetParent === null) return;
      resize();
      if (autoRotate && !dragging && loadedImg) {
        yaw += dt * 0.065;
        dirty = true;
      }
      if (!dirty || !loadedImg || canvas.width < 2 || canvas.height < 2) return;
      dirty = false;
      if (useGL) {
        gl.useProgram(prog);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(uTex, 0);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uYaw, yaw);
        gl.uniform1f(uPitch, pitch);
        gl.uniform1f(uFov, fov);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (ctx2d) {
        const iw = loadedImg.width, ih = loadedImg.height;
        const viewW = Math.min(iw, Math.round(iw * (fov / 180)));
        const normU = (((yaw / (Math.PI * 2)) % 1) + 1) % 1;
        let sx = Math.round(normU * iw - viewW / 2);
        sx = ((sx % iw) + iw) % iw;
        const sy = Math.max(0, Math.min(ih - ih * 0.75, ih * (0.125 - pitch * 0.1)));
        const sh = ih * 0.75;
        if (sx + viewW <= iw) {
          ctx2d.drawImage(loadedImg, sx, sy, viewW, sh, 0, 0, canvas.width, canvas.height);
        } else {
          const w1 = iw - sx;
          const dw1 = (w1 / viewW) * canvas.width;
          ctx2d.drawImage(loadedImg, sx, sy, w1, sh, 0, 0, dw1, canvas.height);
          ctx2d.drawImage(loadedImg, 0, sy, viewW - w1, sh, dw1, 0, canvas.width - dw1, canvas.height);
        }
      }
    }

    function syncAutoBtn() {
      if (!autoBtn) return;
      autoBtn.classList.toggle("active", autoRotate);
      autoBtn.textContent = autoRotate ? "Tự xoay: Bật" : "Tự xoay: Tắt";
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      autoRotate = false;
      syncAutoBtn();
      lastX = e.clientX;
      lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_err) {}
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const sens = 0.0042 * (fov / 65);
      yaw -= dx * sens;
      pitch = Math.max(-1.28, Math.min(1.28, pitch + dy * sens));
      dirty = true;
    });
    const endDrag = () => { dragging = false; };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      fov = Math.max(38, Math.min(92, fov + Math.sign(e.deltaY) * 4));
      dirty = true;
    }, { passive: false });

    if (autoBtn) {
      autoBtn.addEventListener("click", () => {
        autoRotate = !autoRotate;
        syncAutoBtn();
        dirty = true;
      });
      syncAutoBtn();
    }

    setImage(opts.imageUrl, opts.imageTitle, baseYaw, basePitch, baseFov);
    window.addEventListener("resize", () => { resize(); dirty = true; });
    rafId = requestAnimationFrame(renderFrame);

    return {
      resize: () => { resize(); dirty = true; },
      setImage,
      setFov: (f) => { fov = Math.max(38, Math.min(92, f)); dirty = true; },
      reset: () => { yaw = baseYaw; pitch = basePitch; fov = baseFov; dirty = true; },
      getUrl: () => currentUrl,
      getTitle: () => currentTitle,
    };
  }

  const a6PanoScenes = {
    interior_ai: {
      url: "assets/a6/vh06_interior_360_web.jpg",
      title: "Ảnh trải phẳng 360° gợi ý nội thất AI cho căn bàn giao thô Cát Tường (VH06_360 · 2048×1024)",
      badge: "AI gợi ý nội thất · VH06_360",
      cap: "<strong>Gợi ý hoàn thiện nội thất bằng AI (<code>VH06_360</code> · gốc 765 cr · tổng phiên 2.001,6 cr gồm 2 lượt tự vá mép nối 360°):</strong> Dùng cho căn bàn giao thô để khách hình dung phong cách Đông Dương (<em>lưu ý minh bạch: không phải tiêu chuẩn bàn giao của chủ đầu tư</em>). Mặt tiền nhìn qua cửa kính bám sát kiến trúc thật phân khu Cát Tường.",
      yaw: 0.35,
      pitch: -0.04,
      fov: 68,
    },
    real_site: {
      url: "assets/a6/vh07_real_site_360_web.jpg",
      title: "Ảnh trải phẳng 360° tái dựng từ 2 ảnh chụp thực tế hồ 32 ha & Triển lãm Quốc gia (VH07_360_REAL · 2048×1024)",
      badge: "Từ ảnh chụp thực tế · VH07_360_REAL",
      cap: "<strong>Tiện ích thật 360° tái dựng từ 2 ảnh chụp thực tế (<code>VH07_360_REAL</code> · gốc 765 cr · tổng phiên 877,2 cr):</strong> Đứng trên bán đảo công viên ven hồ trung tâm 32 ha nhìn sang mái vòm trắng Trung tâm Hội chợ Triển lãm Quốc gia Thần Kim Quy — đã làm sạch xe tải công trường, giữ nguyên hình khối công trình thật để khách ở xa xoay xem quy mô.",
      yaw: 0.25,
      pitch: -0.05,
      fov: 72,
    },
  };

  const a6Pano = createPano360Viewer({
    canvasId: "a6-pano-canvas",
    loadingId: "a6-pano-loading",
    autoBtnId: "a6-pano-auto",
    imageUrl: a6PanoScenes.interior_ai.url,
    imageTitle: a6PanoScenes.interior_ai.title,
    initialYaw: a6PanoScenes.interior_ai.yaw,
    initialPitch: a6PanoScenes.interior_ai.pitch,
    initialFov: a6PanoScenes.interior_ai.fov,
    autoRotate: true,
  });

  document.querySelectorAll("[data-a6-pano-scene]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.a6PanoScene;
      const sc = a6PanoScenes[key];
      if (!sc || !a6Pano) return;
      document.querySelectorAll("[data-a6-pano-scene]").forEach((b) => b.classList.toggle("active", b === btn));
      a6Pano.setImage(sc.url, sc.title, sc.yaw, sc.pitch, sc.fov);
      const badge = document.getElementById("a6-pano-badge");
      const cap = document.getElementById("a6-pano-cap");
      if (badge) badge.textContent = sc.badge;
      if (cap) cap.innerHTML = sc.cap;
    });
  });

  const b8PanoScenes = {
    cabin: {
      url: "assets/b8/b8_360_cabin_web.jpg",
      title: "Ảnh trải phẳng 360° khoang lái VinFast VF 7 đêm mưa 4800K (Seedream 5.5 · 2048×1024)",
      badge: "Trong khoang lái · 4800K",
      cap: "<strong>Khoang lái VF 7 đêm mưa (4800K · <code>888 cr</code>):</strong> Đạo diễn kéo xoay kiểm trần kính toàn cảnh đọng hạt mưa, vô lăng, màn hình tối trơn không chữ và hàng ghế sau — xác nhận hướng ánh sáng trước khi ra phim trường.",
      yaw: 0.0,
      pitch: 0.02,
      fov: 66,
    },
    exterior: {
      url: "assets/b8/b8_360_exterior_web.jpg",
      title: "Ảnh trải phẳng 360° quanh xe VinFast VF 7 tại sân nhà ấm 2900K (Seedream 5.5 · 2048×1024)",
      badge: "Quanh xe sân nhà · 2900K",
      cap: "<strong>Quanh xe VF 7 tại sân nhà (2900K · <code>1.526,1 cr</code> gồm tự vá mép nối 360°):</strong> Khóa phom dáng xe, biển số tối trơn, mặt đá ướt phản chiếu đèn LED chữ V đỏ và cổng nhà ấm 2900K để chốt vị trí đặt máy quay. (Ghi chú nhỏ: chi tiết chữ V giữa đèn hậu còn nét mảnh nhẹ khi soi sát.)",
      yaw: 1.15,
      pitch: -0.04,
      fov: 66,
    },
  };

  const b8Pano = createPano360Viewer({
    canvasId: "b8-pano-canvas",
    loadingId: "b8-pano-loading",
    autoBtnId: "b8-pano-auto",
    imageUrl: b8PanoScenes.cabin.url,
    imageTitle: b8PanoScenes.cabin.title,
    initialYaw: b8PanoScenes.cabin.yaw,
    initialPitch: b8PanoScenes.cabin.pitch,
    initialFov: b8PanoScenes.cabin.fov,
    autoRotate: true,
  });

  window._panoResizeAll = () => {
    if (a6Pano) a6Pano.resize();
    if (b8Pano) b8Pano.resize();
  };

  const wireReset = (id, viewer) => {
    const btn = document.getElementById(id);
    if (btn && viewer) btn.addEventListener("click", () => viewer.reset());
  };
  const wireFlat = (id, viewer) => {
    const btn = document.getElementById(id);
    if (btn && viewer) btn.addEventListener("click", () => openLb(viewer.getUrl(), viewer.getTitle()));
  };
  const wireFs = (btnId, stageId) => {
    const btn = document.getElementById(btnId);
    const stage = document.getElementById(stageId);
    if (!btn || !stage) return;
    btn.addEventListener("click", () => {
      if (document.fullscreenElement === stage) {
        document.exitFullscreen().catch(() => {});
      } else if (stage.requestFullscreen) {
        stage.requestFullscreen().catch(() => {});
      }
    });
  };

  wireReset("a6-pano-reset", a6Pano);
  wireFlat("a6-pano-flat", a6Pano);
  wireFs("a6-pano-fs", "a6-pano-stage");
  wireReset("b8-pano-reset", b8Pano);
  wireFlat("b8-pano-flat", b8Pano);
  wireFs("b8-pano-fs", "b8-pano-stage");

  // B8 scene switcher
  document.querySelectorAll("[data-b8-pano-scene]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.b8PanoScene;
      const sc = b8PanoScenes[key];
      if (!sc || !b8Pano) return;
      document.querySelectorAll("[data-b8-pano-scene]").forEach((b) => b.classList.toggle("active", b === btn));
      b8Pano.setImage(sc.url, sc.title, sc.yaw, sc.pitch, sc.fov);
      const badge = document.getElementById("b8-pano-badge");
      const cap = document.getElementById("b8-pano-cap");
      if (badge) badge.textContent = sc.badge;
      if (cap) cap.innerHTML = sc.cap;
      document.querySelectorAll("[data-b8-pano-fov]").forEach((b) => b.classList.toggle("active", Number(b.dataset.b8PanoFov) === 66));
    });
  });

  // B8 lens selector (24mm / 35mm / 50mm)
  document.querySelectorAll("[data-b8-pano-fov]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!b8Pano) return;
      document.querySelectorAll("[data-b8-pano-fov]").forEach((b) => b.classList.toggle("active", b === btn));
      b8Pano.setFov(Number(btn.dataset.b8PanoFov));
    });
  });

  renderStudio();
  updateCalc();

  function openB8360() {
    switchTab("b8");
    const targetBtn = document.querySelector('[data-b8tab="b8tab-360"]');
    if (targetBtn) targetBtn.click();
    requestAnimationFrame(() => {
      if (window._panoResizeAll) window._panoResizeAll();
      const box = document.querySelector(".b8-showcase");
      if (box) box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const b8Nav360 = document.getElementById("b8-nav-360");
  if (b8Nav360) {
    b8Nav360.addEventListener("click", (e) => {
      e.preventDefault();
      openB8360();
    });
  }

  // Support direct deep link ?tab=b8, #b8, #b8-360 or #khong-gian-360
  const params = new URLSearchParams(window.location.search);
  if (window.location.hash === "#b8-360") {
    openB8360();
  } else if (params.get("tab") === "b8" || window.location.hash.startsWith("#b8")) {
    switchTab("b8");
  }
})();
