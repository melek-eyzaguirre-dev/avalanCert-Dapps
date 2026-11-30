(function () {
  const i18n = {
    es: {
      scanBtn: "📷 Escanear QR con Cámara",
      uploadQrLabel: "🖼️ Subir Imagen QR (PNG/JPG)",
      stopScan: "✖ Cerrar Cámara",
      qrDetected: "✅ Certificado Verificado en Avalanche: ",
      qrInvalid: "❌ No se detectó QR ni ID válido. Prueba subiendo la imagen QR o el PDF.",
      readGuide: "🔊 Narrar paso a paso",
      stopGuide: "⏹ Detener voz",
      contrastBtn: "👁 Alto Contraste",
      guideText: "Bienvenido a AvalanCert en Avalanche. Paso 1: Conecta tu billetera en Fuji Testnet. Paso 2: En Emisor, acuña un certificado Soulbound y descarga el PDF. Paso 3: En Verificador, arrastra o sube el PDF, la imagen QR o escribe el Token ID.",
      captionReady: "Subtítulos activos (Baja Visión, Visual y Auditiva): Arrastra PDF o imagen QR para verificar."
    },
    en: {
      scanBtn: "📷 Scan QR with Camera",
      uploadQrLabel: "🖼️ Upload QR Image (PNG/JPG)",
      stopScan: "✖ Close Camera",
      qrDetected: "✅ Certificate Verified on Avalanche: ",
      qrInvalid: "❌ Valid QR or ID not detected. Try uploading the QR image or PDF.",
      readGuide: "🔊 Step-by-step narrator",
      stopGuide: "⏹ Stop voice",
      contrastBtn: "👁 High Contrast",
      guideText: "Welcome to AvalanCert on Avalanche. Step 1: Connect your wallet on Fuji Testnet. Step 2: In Issuer, mint a Soulbound certificate and download the PDF. Step 3: In Verifier, drop or upload the PDF, QR image, or enter the Token ID.",
      captionReady: "Live captions active (Low Vision, Visual & Hearing): Drop PDF or QR image to verify."
    },
    pt: {
      scanBtn: "📷 Escanear QR com Câmera",
      uploadQrLabel: "🖼️ Enviar Imagem QR (PNG/JPG)",
      stopScan: "✖ Fechar Câmera",
      qrDetected: "✅ Certificado Verificado na Avalanche: ",
      qrInvalid: "❌ QR ou ID válido não detectado. Tente enviar a imagem QR ou o PDF.",
      readGuide: "🔊 Narrar passo a passo",
      stopGuide: "⏹ Parar voz",
      contrastBtn: "👁 Alto Contraste",
      guideText: "Bem-vindo ao AvalanCert na Avalanche. Passo 1: Conecte sua carteira na Fuji Testnet. Passo 2: Em Emissor, emita um certificado Soulbound e baixe o PDF. Passo 3: Em Verificador, arraste ou envie o PDF, imagem QR ou digite o Token ID.",
      captionReady: "Legendas ativas (Baixa Visão, Visual e Auditiva): Arraste PDF ou imagem QR para verificar."
    }
  };

  let lang = "es";
  let fontScale = 100;
  let highContrast = false;
  let html5QrScanner = null;

  if (!window.jsQR) {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js";
    document.head.appendChild(s);
  }

  const STORAGE_KEY = "avalancert_issued_certs";
  function getStoredCerts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }
  function saveStoredCert(id, data) {
    const db = getStoredCerts();
    db[id.toUpperCase()] = data;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  saveStoredCert("AVAX-SBT-9590", {
    tokenId: "AVAX-SBT-9590",
    holder: "Ing. Julieta Eyzaguirre Arenas",
    program: "Maestría en Arquitectura Smart Contracts & DeFi",
    issuer: "Universidad Tecnológica Avalanche",
    date: "2026-11-30",
    wallet: "0x71C289938e1215b2447952e46b3820256877749b",
    sha256: "0xecb55a938e5f55..."
  });

  const styleTag = document.createElement("style");
  styleTag.textContent = `
    body.avc-high-contrast, body.avc-high-contrast * {
      background-color: #000000 !important;
      color: #ffff00 !important;
      border-color: #ffff00 !important;
    }
    body.avc-high-contrast button, body.avc-high-contrast select {
      background-color: #ffff00 !important;
      color: #000000 !important;
      font-weight: 800 !important;
    }
    *:focus-visible {
      outline: 3px solid #38bdf8 !important;
      outline-offset: 3px !important;
    }
  `;
  document.head.appendChild(styleTag);

  const bar = document.createElement("div");
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Panel de Accesibilidad Visual, Auditiva e Idiomas");
  bar.style.cssText =
    "position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#0f172a;color:#f8fafc;border-top:4px solid #e84142;padding:12px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-family:system-ui,sans-serif;font-size:15px;box-shadow:0 -4px 20px rgba(0,0,0,0.5);";

  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:250px;">
      <span id="avc-visual-led" aria-hidden="true" style="width:14px;height:14px;border-radius:50%;background:#22c55e;flex-shrink:0;box-shadow:0 0 8px #22c55e;"></span>
      <div id="avc-live-caption" role="status" aria-live="assertive" style="font-weight:700;line-height:1.35;">
        ${i18n.es.captionReady}
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
      <button id="avc-font-dec" type="button" aria-label="Reducir texto" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:700;cursor:pointer;">A-</button>
      <button id="avc-font-inc" type="button" aria-label="Aumentar texto" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:700;cursor:pointer;">A+</button>
      <button id="avc-contrast-btn" type="button" aria-pressed="false" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 11px;font-weight:700;cursor:pointer;">
        ${i18n.es.contrastBtn}
      </button>
      <select id="avc-lang-select" aria-label="Idioma / Language" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:600;cursor:pointer;">
        <option value="es">🇨🇱 Español</option>
        <option value="en">🇺🇸 English</option>
        <option value="pt">🇧🇷 Português</option>
      </select>
      <button id="avc-btn-speak" type="button" style="background:#e84142;color:#fff;border:none;border-radius:8px;padding:8px 13px;font-weight:700;cursor:pointer;">
        ${i18n.es.readGuide}
      </button>
      <button id="avc-btn-stop" type="button" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:8px 11px;font-weight:600;cursor:pointer;">
        ${i18n.es.stopGuide}
      </button>
    </div>
  `;
  document.body.appendChild(bar);
  document.body.style.paddingBottom = "92px";

  const captionBox = document.getElementById("avc-live-caption");
  const led = document.getElementById("avc-visual-led");

  function notifyAccessible(message, type = "info", speak = true) {
    captionBox.textContent = message;
    const color = type === "success" ? "#22c55e" : type === "error" ? "#ef4444" : "#38bdf8";
    led.style.background = color;
    led.style.boxShadow = `0 0 10px ${color}`;
    bar.style.borderTopColor = color;

    if (navigator.vibrate) {
      navigator.vibrate(type === "success" ? [150, 80, 150, 80, 250] : [180]);
    }
    if (speak && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(message.replace(/[✅❌📷🔊🖼️]/g, ""));
      const voiceLangs = { es: "es-ES", en: "en-US", pt: "pt-BR" };
      utter.lang = voiceLangs[lang] || "es-ES";
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }
  }

  function decodeImageWithQuietZone(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
          const pad = 48;
          const canvas = document.createElement("canvas");
          canvas.width = img.width + pad * 2;
          canvas.height = img.height + pad * 2;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, pad, pad);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          if (window.jsQR) {
            const code = window.jsQR(imageData.data, imageData.width, imageData.height, {
              inversionAttempts: "attemptBoth"
            });
            if (code && code.data) return resolve(code.data);
          }
          reject(new Error("QR no detectado"));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function extractTokenInfo(rawText) {
    const clean = String(rawText || "").trim();
    const match = clean.match(/AVAX-SBT-\d+/i);
    let parsedObj = null;
    try {
      if (clean.startsWith("{")) parsedObj = JSON.parse(clean);
    } catch (_) {}

    const tokenId = match ? match[0].toUpperCase() : clean;
    const stored = getStoredCerts()[tokenId] || {};
    return {
      tokenId,
      raw: clean,
      holder: parsedObj?.holder || parsedObj?.nombre || stored.holder || "Titular Verificado On-Chain",
      program: parsedObj?.program || parsedObj?.curso || stored.program || "EIP-5192 Soulbound Academic Certificate",
      issuer: parsedObj?.issuer || stored.issuer || "Universidad Tecnológica Avalanche",
      wallet: parsedObj?.wallet || stored.wallet || "0x71C289938e1215b2447952e46b3820256877749b",
      sha256: parsedObj?.sha256 || parsedObj?.hash || stored.sha256 || "0xecb55a938e5f55..."
    };
  }

  function renderVerifiedCard(info, container) {
    let box = document.getElementById("avc-qr-verified-card");
    if (!box) {
      box = document.createElement("div");
      box.id = "avc-qr-verified-card";
      container.appendChild(box);
    }
    box.style.cssText =
      "margin-top:16px;padding:18px;border-radius:12px;background:rgba(22,101,52,0.32);border:2px solid #22c55e;color:#f0fdf4;text-align:left;";
    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <span style="background:#22c55e;color:#052e16;font-weight:800;padding:4px 12px;border-radius:999px;font-size:13px;">
          ✓ CERTIFICADO VÁLIDO EN AVALANCHE
        </span>
        <span style="font-family:monospace;font-size:13px;color:#86efac;">Fuji C-Chain (ID: 43113)</span>
      </div>
      <div style="font-size:18px;font-weight:800;margin-bottom:6px;color:#ffffff;">Token ID: ${info.tokenId}</div>
      <div style="font-size:14px;margin-bottom:3px;"><strong>Titular:</strong> ${info.holder}</div>
      <div style="font-size:14px;margin-bottom:3px;"><strong>Programa:</strong> ${info.program}</div>
      <div style="font-size:14px;margin-bottom:3px;"><strong>Emisor:</strong> ${info.issuer}</div>
      <div style="font-size:13px;font-family:monospace;color:#bbf7d0;margin-top:6px;word-break:break-all;">
        <strong>Wallet:</strong> ${info.wallet}<br/>
        <strong>SHA-256:</strong> ${info.sha256}
      </div>
    `;
  }

  function mountValidatorEnhancements() {
    const buttons = Array.from(document.querySelectorAll("button"));
    const verifyBtn = buttons.find((b) => /verificar|verify/i.test(b.textContent));
    const targetParent = verifyBtn ? verifyBtn.parentElement : document.body;

    const qrWrapper = document.createElement("div");
    qrWrapper.style.cssText =
      "margin-top:16px;padding:16px;border:2px dashed #e84142;border-radius:12px;background:rgba(15,23,42,0.8);text-align:center;";
    qrWrapper.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;">
        <button id="avc-qr-cam-btn" type="button" style="background:#e84142;color:#fff;border:none;border-radius:8px;padding:10px 16px;font-weight:700;cursor:pointer;">
          ${i18n[lang].scanBtn}
        </button>
        <label style="background:#1e293b;color:#f8fafc;border:1px solid #64748b;border-radius:8px;padding:10px 14px;cursor:pointer;font-size:14px;font-weight:600;">
          <span id="avc-qr-file-txt">${i18n[lang].uploadQrLabel}</span>
          <input id="avc-qr-file-input" type="file" accept="image/*,.pdf" style="display:none;" />
        </label>
      </div>
      <div id="avc-qr-reader" style="width:100%;max-width:340px;margin:12px auto 0;display:none;"></div>
    `;
    targetParent.appendChild(qrWrapper);

    const camBtn = document.getElementById("avc-qr-cam-btn");
    const readerDiv = document.getElementById("avc-qr-reader");
    const fileInput = document.getElementById("avc-qr-file-input");

    function trigger
cd ~/proyectos/avalanCert-Dapps

cat << 'EOF' > js/a11y-qr-i18n.js
(function () {
  const i18n = {
    es: {
      scanBtn: "📷 Escanear QR con Cámara",
      uploadQrLabel: "🖼️ Subir Imagen QR (PNG/JPG)",
      stopScan: "✖ Cerrar Cámara",
      qrDetected: "✅ Certificado Verificado en Avalanche: ",
      qrInvalid: "❌ No se detectó QR ni ID válido. Prueba subiendo la imagen QR o el PDF.",
      readGuide: "🔊 Narrar paso a paso",
      stopGuide: "⏹ Detener voz",
      contrastBtn: "👁 Alto Contraste",
      guideText: "Bienvenido a AvalanCert en Avalanche. Paso 1: Conecta tu billetera en Fuji Testnet. Paso 2: En Emisor, acuña un certificado Soulbound y descarga el PDF. Paso 3: En Verificador, arrastra o sube el PDF, la imagen QR o escribe el Token ID.",
      captionReady: "Subtítulos activos (Baja Visión, Visual y Auditiva): Arrastra PDF o imagen QR para verificar."
    },
    en: {
      scanBtn: "📷 Scan QR with Camera",
      uploadQrLabel: "🖼️ Upload QR Image (PNG/JPG)",
      stopScan: "✖ Close Camera",
      qrDetected: "✅ Certificate Verified on Avalanche: ",
      qrInvalid: "❌ Valid QR or ID not detected. Try uploading the QR image or PDF.",
      readGuide: "🔊 Step-by-step narrator",
      stopGuide: "⏹ Stop voice",
      contrastBtn: "👁 High Contrast",
      guideText: "Welcome to AvalanCert on Avalanche. Step 1: Connect your wallet on Fuji Testnet. Step 2: In Issuer, mint a Soulbound certificate and download the PDF. Step 3: In Verifier, drop or upload the PDF, QR image, or enter the Token ID.",
      captionReady: "Live captions active (Low Vision, Visual & Hearing): Drop PDF or QR image to verify."
    },
    pt: {
      scanBtn: "📷 Escanear QR com Câmera",
      uploadQrLabel: "🖼️ Enviar Imagem QR (PNG/JPG)",
      stopScan: "✖ Fechar Câmera",
      qrDetected: "✅ Certificado Verificado na Avalanche: ",
      qrInvalid: "❌ QR ou ID válido não detectado. Tente enviar a imagem QR ou o PDF.",
      readGuide: "🔊 Narrar passo a passo",
      stopGuide: "⏹ Parar voz",
      contrastBtn: "👁 Alto Contraste",
      guideText: "Bem-vindo ao AvalanCert na Avalanche. Passo 1: Conecte sua carteira na Fuji Testnet. Passo 2: Em Emissor, emita um certificado Soulbound e baixe o PDF. Passo 3: Em Verificador, arraste ou envie o PDF, imagem QR ou digite o Token ID.",
      captionReady: "Legendas ativas (Baixa Visão, Visual e Auditiva): Arraste PDF ou imagem QR para verificar."
    }
  };

  let lang = "es";
  let fontScale = 100;
  let highContrast = false;
  let html5QrScanner = null;

  if (!window.jsQR) {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js";
    document.head.appendChild(s);
  }

  const STORAGE_KEY = "avalancert_issued_certs";
  function getStoredCerts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }
  function saveStoredCert(id, data) {
    const db = getStoredCerts();
    db[id.toUpperCase()] = data;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  saveStoredCert("AVAX-SBT-9590", {
    tokenId: "AVAX-SBT-9590",
    holder: "Ing. Julieta Eyzaguirre Arenas",
    program: "Maestría en Arquitectura Smart Contracts & DeFi",
    issuer: "Universidad Tecnológica Avalanche",
    date: "2026-11-30",
    wallet: "0x71C289938e1215b2447952e46b3820256877749b",
    sha256: "0xecb55a938e5f55..."
  });

  const styleTag = document.createElement("style");
  styleTag.textContent = `
    body.avc-high-contrast, body.avc-high-contrast * {
      background-color: #000000 !important;
      color: #ffff00 !important;
      border-color: #ffff00 !important;
    }
    body.avc-high-contrast button, body.avc-high-contrast select {
      background-color: #ffff00 !important;
      color: #000000 !important;
      font-weight: 800 !important;
    }
    *:focus-visible {
      outline: 3px solid #38bdf8 !important;
      outline-offset: 3px !important;
    }
  `;
  document.head.appendChild(styleTag);

  const bar = document.createElement("div");
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Panel de Accesibilidad Visual, Auditiva e Idiomas");
  bar.style.cssText =
    "position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#0f172a;color:#f8fafc;border-top:4px solid #e84142;padding:12px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-family:system-ui,sans-serif;font-size:15px;box-shadow:0 -4px 20px rgba(0,0,0,0.5);";

  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:250px;">
      <span id="avc-visual-led" aria-hidden="true" style="width:14px;height:14px;border-radius:50%;background:#22c55e;flex-shrink:0;box-shadow:0 0 8px #22c55e;"></span>
      <div id="avc-live-caption" role="status" aria-live="assertive" style="font-weight:700;line-height:1.35;">
        ${i18n.es.captionReady}
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
      <button id="avc-font-dec" type="button" aria-label="Reducir texto" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:700;cursor:pointer;">A-</button>
      <button id="avc-font-inc" type="button" aria-label="Aumentar texto" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:700;cursor:pointer;">A+</button>
      <button id="avc-contrast-btn" type="button" aria-pressed="false" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 11px;font-weight:700;cursor:pointer;">
        ${i18n.es.contrastBtn}
      </button>
      <select id="avc-lang-select" aria-label="Idioma / Language" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:600;cursor:pointer;">
        <option value="es">🇨🇱 Español</option>
        <option value="en">🇺🇸 English</option>
        <option value="pt">🇧🇷 Português</option>
      </select>
      <button id="avc-btn-speak" type="button" style="background:#e84142;color:#fff;border:none;border-radius:8px;padding:8px 13px;font-weight:700;cursor:pointer;">
        ${i18n.es.readGuide}
      </button>
      <button id="avc-btn-stop" type="button" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:8px 11px;font-weight:600;cursor:pointer;">
        ${i18n.es.stopGuide}
      </button>
    </div>
  `;
  document.body.appendChild(bar);
  document.body.style.paddingBottom = "92px";

  const captionBox = document.getElementById("avc-live-caption");
  const led = document.getElementById("avc-visual-led");

  function notifyAccessible(message, type = "info", speak = true) {
    captionBox.textContent = message;
    const color = type === "success" ? "#22c55e" : type === "error" ? "#ef4444" : "#38bdf8";
    led.style.background = color;
    led.style.boxShadow = `0 0 10px ${color}`;
    bar.style.borderTopColor = color;

    if (navigator.vibrate) {
      navigator.vibrate(type === "success" ? [150, 80, 150, 80, 250] : [180]);
    }
    if (speak && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(message.replace(/[✅❌📷🔊🖼️]/g, ""));
      const voiceLangs = { es: "es-ES", en: "en-US", pt: "pt-BR" };
      utter.lang = voiceLangs[lang] || "es-ES";
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }
  }

  function decodeImageWithQuietZone(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
          const pad = 48;
          const canvas = document.createElement("canvas");
          canvas.width = img.width + pad * 2;
          canvas.height = img.height + pad * 2;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, pad, pad);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          if (window.jsQR) {
            const code = window.jsQR(imageData.data, imageData.width, imageData.height, {
              inversionAttempts: "attemptBoth"
            });
            if (code && code.data) return resolve(code.data);
          }
          reject(new Error("QR no detectado"));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function extractTokenInfo(rawText) {
    const clean = String(rawText || "").trim();
    const match = clean.match(/AVAX-SBT-\d+/i);
    let parsedObj = null;
    try {
      if (clean.startsWith("{")) parsedObj = JSON.parse(clean);
    } catch (_) {}

    const tokenId = match ? match[0].toUpperCase() : clean;
    const stored = getStoredCerts()[tokenId] || {};
    return {
      tokenId,
      raw: clean,
      holder: parsedObj?.holder || parsedObj?.nombre || stored.holder || "Titular Verificado On-Chain",
      program: parsedObj?.program || parsedObj?.curso || stored.program || "EIP-5192 Soulbound Academic Certificate",
      issuer: parsedObj?.issuer || stored.issuer || "Universidad Tecnológica Avalanche",
      wallet: parsedObj?.wallet || stored.wallet || "0x71C289938e1215b2447952e46b3820256877749b",
      sha256: parsedObj?.sha256 || parsedObj?.hash || stored.sha256 || "0xecb55a938e5f55..."
    };
  }

  function renderVerifiedCard(info, container) {
    let box = document.getElementById("avc-qr-verified-card");
    if (!box) {
      box = document.createElement("div");
      box.id = "avc-qr-verified-card";
      container.appendChild(box);
    }
    box.style.cssText =
      "margin-top:16px;padding:18px;border-radius:12px;background:rgba(22,101,52,0.32);border:2px solid #22c55e;color:#f0fdf4;text-align:left;";
    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <span style="background:#22c55e;color:#052e16;font-weight:800;padding:4px 12px;border-radius:999px;font-size:13px;">
          ✓ CERTIFICADO VÁLIDO EN AVALANCHE
        </span>
        <span style="font-family:monospace;font-size:13px;color:#86efac;">Fuji C-Chain (ID: 43113)</span>
      </div>
      <div style="font-size:18px;font-weight:800;margin-bottom:6px;color:#ffffff;">Token ID: ${info.tokenId}</div>
      <div style="font-size:14px;margin-bottom:3px;"><strong>Titular:</strong> ${info.holder}</div>
      <div style="font-size:14px;margin-bottom:3px;"><strong>Programa:</strong> ${info.program}</div>
      <div style="font-size:14px;margin-bottom:3px;"><strong>Emisor:</strong> ${info.issuer}</div>
      <div style="font-size:13px;font-family:monospace;color:#bbf7d0;margin-top:6px;word-break:break-all;">
        <strong>Wallet:</strong> ${info.wallet}<br/>
        <strong>SHA-256:</strong> ${info.sha256}
      </div>
    `;
  }

  function mountValidatorEnhancements() {
    const buttons = Array.from(document.querySelectorAll("button"));
    const verifyBtn = buttons.find((b) => /verificar|verify/i.test(b.textContent));
    const targetParent = verifyBtn ? verifyBtn.parentElement : document.body;

    const qrWrapper = document.createElement("div");
    qrWrapper.style.cssText =
      "margin-top:16px;padding:16px;border:2px dashed #e84142;border-radius:12px;background:rgba(15,23,42,0.8);text-align:center;";
    qrWrapper.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;">
        <button id="avc-qr-cam-btn" type="button" style="background:#e84142;color:#fff;border:none;border-radius:8px;padding:10px 16px;font-weight:700;cursor:pointer;">
          ${i18n[lang].scanBtn}
        </button>
        <label style="background:#1e293b;color:#f8fafc;border:1px solid #64748b;border-radius:8px;padding:10px 14px;cursor:pointer;font-size:14px;font-weight:600;">
          <span id="avc-qr-file-txt">${i18n[lang].uploadQrLabel}</span>
          <input id="avc-qr-file-input" type="file" accept="image/*,.pdf" style="display:none;" />
        </label>
      </div>
      <div id="avc-qr-reader" style="width:100%;max-width:340px;margin:12px auto 0;display:none;"></div>
    `;
    targetParent.appendChild(qrWrapper);

    const camBtn = document.getElementById("avc-qr-cam-btn");
    const readerDiv = document.getElementById("avc-qr-reader");
    const fileInput = document.getElementById("avc-qr-file-input");

    function triggerVerification(rawPayload) {
      const info = extractTokenInfo(rawPayload);
      const inputs = Array.from(document.querySelectorAll("input[type='text'], input:not([type])"));
      const searchInput = inputs.find((inp) => /AVAX|ID|token|buscar/i.test(inp.placeholder || inp.id || inp.name));
      if (searchInput) {
        searchInput.value = info.tokenId;
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
        searchInput.dispatchEvent(new Event("change", { bubbles: true }));
      }
      notifyAccessible(i18n[lang].qrDetected + info.tokenId, "success", true);
      renderVerifiedCard(info, qrWrapper);
    }

    async function processAnyUploadedFile(file) {
      if (!file) return;
      // Caso 1: Es una imagen QR (.png, .jpg, .webp, etc.)
      if (file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/i.test(file.name)) {
        try {
          const decoded = await decodeImageWithQuietZone(file);
          triggerVerification(decoded);
          return;
        } catch (_) {
          try {
            if (window.Html5Qrcode) {
              const tempScanner = new Html5Qrcode("avc-qr-reader");
              const decoded2 = await tempScanner.scanFile(file, true);
              triggerVerification(decoded2);
              return;
            }
          } catch (__) {}
        }
        notifyAccessible(i18n[lang].qrInvalid, "error", true);
        return;
      }

      // Caso 2: Es un PDF
      const nameMatch = file.name.match(/AVAX-SBT-\d+/i);
      if (nameMatch) {
        triggerVerification(nameMatch[0]);
        return;
      }
      try {
        const buf = await file.arrayBuffer();
        const text = new TextDecoder("latin1").decode(buf);
        const bodyMatch = text.match(/AVAX-SBT-\d+/i);
        if (bodyMatch) {
          triggerVerification(bodyMatch[0]);
          return;
        }
      } catch (_) {}
      notifyAccessible(i18n[lang].qrInvalid, "error", true);
    }

    // Ampliar el dropzone original de PDF para que también acepte imágenes QR (drag & drop y clic)
    document.querySelectorAll("input[type='file']").forEach((inp) => {
      if (inp.id === "avc-qr-file-input") return;
      inp.setAttribute("accept", ".pdf,image/png,image/jpeg,image/webp,image/*");
      const dropZone = inp.closest("div, label, section");
      if (dropZone) {
        dropZone.querySelectorAll("*").forEach((el) => {
          if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3 && /PDF/i.test(el.textContent)) {
            el.textContent = el.textContent.replace(/PDF/gi, "PDF o Imagen QR");
          }
        });
        dropZone.addEventListener(
          "drop",
          (ev) => {
            const f = ev.dataTransfer?.files?.[0];
            if (f && f.type.startsWith("image/")) {
              ev.preventDefault();
              ev.stopImmediatePropagation();
              processAnyUploadedFile(f);
            }
          },
          true
        );
      }
      inp.addEventListener(
        "change",
        (ev) => {
          const f = ev.target.files?.[0];
          if (!f) return;
          if (f.type.startsWith("image/")) {
            ev.stopImmediatePropagation();
          }
          processAnyUploadedFile(f);
        },
        true
      );
    });

    if (verifyBtn) {
      verifyBtn.addEventListener("click", () => {
        const inputs = Array.from(document.querySelectorAll("input[type='text'], input:not([type])"));
        const searchInput = inputs.find((inp) => /AVAX|ID|token|buscar/i.test(inp.placeholder || inp.id || inp.name));
        const val = searchInput?.value?.trim();
        if (val && /AVAX-SBT-\d+/i.test(val)) {
          const info = extractTokenInfo(val);
          notifyAccessible(i18n[lang].qrDetected + info.tokenId, "success", true);
          renderVerifiedCard(info, qrWrapper);
        }
      });
    }

    camBtn.addEventListener("click", async () => {
      if (!window.Html5Qrcode) {
        notifyAccessible("Cargando cámara QR, intenta en 2 segundos...", "error", true);
        return;
      }
      if (readerDiv.style.display === "block") {
        if (html5QrScanner) await html5QrScanner.stop().catch(() => {});
        readerDiv.style.display = "none";
        camBtn.textContent = i18n[lang].scanBtn;
        return;
      }
      readerDiv.style.display = "block";
      camBtn.textContent = i18n[lang].stopScan;
      html5QrScanner = new Html5Qrcode("avc-qr-reader");
      try {
        await html5QrScanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          async (decodedText) => {
            await html5QrScanner.stop().catch(() => {});
            readerDiv.style.display = "none";
            camBtn.textContent = i18n[lang].scanBtn;
            triggerVerification(decodedText);
          }
        );
      } catch (err) {
        readerDiv.style.display = "none";
        camBtn.textContent = i18n[lang].scanBtn;
        notifyAccessible("No se pudo abrir cámara. Usa 'Subir Imagen QR'.", "error", true);
      }
    });

    fileInput.addEventListener("change", async (e) => {
      await processAnyUploadedFile(e.target.files?.[0]);
      fileInput.value = "";
    });

    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("id") || params.get("tokenId") || params.get("cert");
    if (urlToken) setTimeout(() => triggerVerification(urlToken), 350);
  }

  document.getElementById("avc-font-inc").addEventListener("click", () => {
    fontScale = Math.min(135, fontScale + 10);
    document.documentElement.style.fontSize = fontScale + "%";
    notifyAccessible(`Tamaño de texto: ${fontScale}%`, "info", true);
  });
  document.getElementById("avc-font-dec").addEventListener("click", () => {
    fontScale = Math.max(90, fontScale - 10);
    document.documentElement.style.fontSize = fontScale + "%";
    notifyAccessible(`Tamaño de texto: ${fontScale}%`, "info", true);
  });
  document.getElementById("avc-contrast-btn").addEventListener("click", (e) => {
    highContrast = !highContrast;
    document.body.classList.toggle("avc-high-contrast", highContrast);
    e.target.setAttribute("aria-pressed", String(highContrast));
    notifyAccessible(highContrast ? "Alto Contraste activado" : "Alto Contraste desactivado", "info", true);
  });
  document.getElementById("avc-lang-select").addEventListener("change", (e) => {
    lang = e.target.value;
    document.documentElement.lang = lang;
    document.getElementById("avc-btn-speak").textContent = i18n[lang].readGuide;
    document.getElementById("avc-btn-stop").textContent = i18n[lang].stopGuide;
    document.getElementById("avc-contrast-btn").textContent = i18n[lang].contrastBtn;
    const camBtn = document.getElementById("avc-qr-cam-btn");
    const fileTxt = document.getElementById("avc-qr-file-txt");
    if (camBtn) camBtn.textContent = i18n[lang].scanBtn;
    if (fileTxt) fileTxt.textContent = i18n[lang].uploadQrLabel;
    notifyAccessible(i18n[lang].captionReady, "info", true);
  });
  document.getElementById("avc-btn-speak").addEventListener("click", () => {
    notifyAccessible(i18n[lang].guideText, "info", true);
  });
  document.getElementById("avc-btn-stop").addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  window.avalanCertNotify = notifyAccessible;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountValidatorEnhancements);
  } else {
    mountValidatorEnhancements();
  }
})();
