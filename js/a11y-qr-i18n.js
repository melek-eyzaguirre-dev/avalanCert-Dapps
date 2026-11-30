(function () {
  // 1. DICCIONARIO MULTIIDIOMA (ES / EN / PT)
  const i18n = {
    es: {
      scanBtn: "📷 Escanear QR / Subir Imagen QR",
      stopScan: "✖ Cerrar Cámara",
      uploadQrLabel: "O selecciona una imagen con código QR",
      qrDetected: "Código QR detectado y verificado: ",
      qrInvalid: "No se pudo leer un código QR válido.",
      readGuide: "🔊 Narrar paso a paso",
      stopGuide: "⏹ Detener voz",
      guideText: "Bienvenido a AvalanCert en Avalanche. Paso 1: Conecta tu billetera en Fuji Testnet. Paso 2: En Emisor, acuña un certificado Soulbound y descarga el PDF con QR. Paso 3: En Verificador, sube el PDF, escanea el código QR o ingresa el Token ID para validar en blockchain.",
      captionReady: "Subtítulos activos (Accesibilidad Auditiva y Visual): Listo para guiar o escanear QR."
    },
    en: {
      scanBtn: "📷 Scan QR / Upload QR Image",
      stopScan: "✖ Close Camera",
      uploadQrLabel: "Or select an image containing a QR code",
      qrDetected: "QR code detected and verified: ",
      qrInvalid: "Could not read a valid QR code.",
      readGuide: "🔊 Step-by-step narrator",
      stopGuide: "⏹ Stop voice",
      guideText: "Welcome to AvalanCert on Avalanche. Step 1: Connect your wallet on Fuji Testnet. Step 2: In Issuer, mint a Soulbound certificate and download the PDF with QR. Step 3: In Verifier, upload the PDF, scan the QR code, or enter the Token ID to verify on-chain.",
      captionReady: "Live captions active (Hearing & Visual Accessibility): Ready to guide or scan QR."
    },
    pt: {
      scanBtn: "📷 Escanear QR / Enviar Imagem QR",
      stopScan: "✖ Fechar Câmera",
      uploadQrLabel: "Ou selecione uma imagem com código QR",
      qrDetected: "Código QR detectado e verificado: ",
      qrInvalid: "Não foi possível ler um código QR válido.",
      readGuide: "🔊 Narrar passo a passo",
      stopGuide: "⏹ Parar voz",
      guideText: "Bem-vindo ao AvalanCert na Avalanche. Passo 1: Conecte sua carteira na Fuji Testnet. Passo 2: Em Emissor, emita um certificado Soulbound e baixe o PDF com QR. Passo 3: Em Verificador, envie o PDF, escaneie o código QR ou insira o Token ID para validar na blockchain.",
      captionReady: "Legendas ativas (Acessibilidade Auditiva e Visual): Pronto para guiar ou escanear QR."
    }
  };

  let lang = "es";
  let html5QrScanner = null;

  // 2. BARRA DE ACCESIBILIDAD (LECTOR DE PANTALLA + SUBTÍTULOS VISUALES + IDIOMAS)
  const bar = document.createElement("div");
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Accesibilidad, Subtítulos e Idiomas");
  bar.style.cssText =
    "position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#0f172a;color:#f8fafc;border-top:3px solid #e84142;padding:12px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;font-family:system-ui,sans-serif;font-size:15px;box-shadow:0 -4px 20px rgba(0,0,0,0.45);";

  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:260px;">
      <span id="avc-visual-led" aria-hidden="true" style="width:12px;height:12px;border-radius:50%;background:#22c55e;flex-shrink:0;"></span>
      <div id="avc-live-caption" role="status" aria-live="assertive" style="font-weight:600;line-height:1.35;">
        ${i18n.es.captionReady}
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
      <select id="avc-lang-select" aria-label="Idioma / Language" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:600;cursor:pointer;">
        <option value="es">🇨🇱 Español</option>
        <option value="en">🇺🇸 English</option>
        <option value="pt">🇧🇷 Português</option>
      </select>
      <button id="avc-btn-speak" type="button" style="background:#e84142;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;">
        ${i18n.es.readGuide}
      </button>
      <button id="avc-btn-stop" type="button" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:8px 12px;font-weight:600;cursor:pointer;">
        ${i18n.es.stopGuide}
      </button>
    </div>
  `;
  document.body.appendChild(bar);
  document.body.style.paddingBottom = "84px";

  const captionBox = document.getElementById("avc-live-caption");
  const led = document.getElementById("avc-visual-led");

  // Función central: actualiza subtítulos visuales (baja audición), vibra y narra por voz (discapacidad visual)
  function notifyAccessible(message, type = "info") {
    captionBox.textContent = message;
    led.style.background = type === "success" ? "#22c55e" : type === "error" ? "#ef4444" : "#38bdf8";
    bar.style.borderTopColor = type === "success" ? "#22c55e" : type === "error" ? "#ef4444" : "#e84142";

    // Alerta háptica para dispositivos móviles (personas sordas / baja audición)
    if (navigator.vibrate) {
      navigator.vibrate(type === "success" ? [150, 80, 150, 80, 250] : [200]);
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(message);
      const voiceLangs = { es: "es-ES", en: "en-US", pt: "pt-BR" };
      utter.lang = voiceLangs[lang] || "es-ES";
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }
  }

  // 3. INYECTAR ESCÁNER QR EN LA SECCIÓN DE VERIFICACIÓN
  function mountQrScanner() {
    // Busca el botón "Verificar" o el contenedor del validador
    const buttons = Array.from(document.querySelectorAll("button"));
    const verifyBtn = buttons.find((b) => /verificar|verify/i.test(b.textContent));
    const targetParent = verifyBtn ? verifyBtn.parentElement : document.body;

    const qrWrapper = document.createElement("div");
    qrWrapper.style.cssText =
      "margin-top:16px;padding:16px;border:2px dashed #e84142;border-radius:12px;background:rgba(15,23,42,0.6);text-align:center;";
    qrWrapper.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;">
        <button id="avc-qr-cam-btn" type="button" style="background:#e84142;color:#fff;border:none;border-radius:8px;padding:10px 16px;font-weight:700;cursor:pointer;">
          ${i18n[lang].scanBtn}
        </button>
        <label style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:10px 14px;cursor:pointer;font-size:14px;">
          📁 <span id="avc-qr-file-txt">${i18n[lang].uploadQrLabel}</span>
          <input id="avc-qr-file-input" type="file" accept="image/*" style="display:none;" />
        </label>
      </div>
      <div id="avc-qr-reader" style="width:100%;max-width:340px;margin:12px auto 0;display:none;"></div>
    `;
    targetParent.appendChild(qrWrapper);

    const camBtn = document.getElementById("avc-qr-cam-btn");
    const readerDiv = document.getElementById("avc-qr-reader");
    const fileInput = document.getElementById("avc-qr-file-input");

    function handleDecodedToken(decodedText) {
      // Extrae el ID si el QR viene como URL (ej. ?id=AVAX-SBT-9142) o texto directo
      let tokenId = decodedText.trim();
      try {
        if (tokenId.startsWith("http")) {
          const urlObj = new URL(tokenId);
          tokenId =
            urlObj.searchParams.get("id") ||
            urlObj.searchParams.get("tokenId") ||
            urlObj.pathname.split("/").filter(Boolean).pop() ||
            tokenId;
        }
      } catch (_) {}

      // Busca el input de texto del validador y dispara la verificación automática
      const inputs = Array.from(document.querySelectorAll("input[type='text'], input:not([type])"));
      const searchInput = inputs.find((inp) => /AVAX|ID|token|buscar/i.test(inp.placeholder || inp.id || inp.name));
      if (searchInput) {
        searchInput.value = tokenId;
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
        searchInput.dispatchEvent(new Event("change", { bubbles: true }));
      }

      notifyAccessible(i18n[lang].qrDetected + tokenId, "success");

      if (verifyBtn) {
        setTimeout(() => verifyBtn.click(), 250);
      }
    }

    camBtn.addEventListener("click", async () => {
      if (!window.Html5Qrcode) {
        notifyAccessible("Cargando motor de cámara QR, intenta en 2 segundos...", "error");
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
            handleDecodedToken(decodedText);
          }
        );
      } catch (err) {
        readerDiv.style.display = "none";
        camBtn.textContent = i18n[lang].scanBtn;
        notifyAccessible("No se pudo abrir la cámara. Usa el botón de subir imagen QR.", "error");
      }
    });

    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file || !window.Html5Qrcode) return;
      const tempScanner = new Html5Qrcode("avc-qr-reader");
      try {
        const decodedText = await tempScanner.scanFile(file, true);
        handleDecodedToken(decodedText);
      } catch (err) {
        notifyAccessible(i18n[lang].qrInvalid, "error");
      }
    });

    // 4. VERIFICACIÓN AUTOMÁTICA SI ABREN EL QR DESDE LA CÁMARA DEL CELULAR (?id=...)
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("id") || params.get("tokenId") || params.get("cert");
    if (urlToken) {
      setTimeout(() => handleDecodedToken(urlToken), 500);
    }
  }

  // Eventos de idioma y narración
  document.getElementById("avc-lang-select").addEventListener("change", (e) => {
    lang = e.target.value;
    document.documentElement.lang = lang;
    document.getElementById("avc-btn-speak").textContent = i18n[lang].readGuide;
    document.getElementById("avc-btn-stop").textContent = i18n[lang].stopGuide;
    const camBtn = document.getElementById("avc-qr-cam-btn");
    const fileTxt = document.getElementById("avc-qr-file-txt");
    if (camBtn) camBtn.textContent = i18n[lang].scanBtn;
    if (fileTxt) fileTxt.textContent = i18n[lang].uploadQrLabel;
    notifyAccessible(i18n[lang].captionReady, "info");
  });

  document.getElementById("avc-btn-speak").addEventListener("click", () => {
    notifyAccessible(i18n[lang].guideText, "info");
  });

  document.getElementById("avc-btn-stop").addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  // Narrar automáticamente cuando el usuario cambia de pestaña (Emisor, Billetera, Verificador, Admin)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button, a");
    if (!btn) return;
    const label = btn.textContent.trim();
    if (label && label.length < 45 && !btn.id.startsWith("avc-")) {
      captionBox.textContent = `▶ ${label}`;
    }
  });

  window.avalanCertNotify = notifyAccessible;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountQrScanner);
  } else {
    mountQrScanner();
  }
})();
