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
  fetch("data/a6_data.json")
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

  renderStudio();
  updateCalc();

  // Support direct deep link ?tab=b8 or #b8
  const params = new URLSearchParams(window.location.search);
  if (params.get("tab") === "b8" || window.location.hash.startsWith("#b8")) {
    switchTab("b8");
  }
})();
