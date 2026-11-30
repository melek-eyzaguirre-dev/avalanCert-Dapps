(function () {
  const dict = {
    es: {
      title: "AvalanCert — Certificados Verificables en Avalanche",
      guide: "Paso 1: Conecta tu billetera en red Avalanche Fuji. Paso 2: Emite o valida el hash del certificado en Snowtrace.",
      readBtn: "🔊 Leer guía",
      stopBtn: "⏹ Detener",
      captionInit: "Subtítulos activos: Haz clic en 'Leer guía' para escuchar las instrucciones paso a paso."
    },
    en: {
      title: "AvalanCert — Verifiable Credentials on Avalanche",
      guide: "Step 1: Connect your wallet on Avalanche Fuji network. Step 2: Issue or verify the certificate hash on Snowtrace.",
      readBtn: "🔊 Read guide",
      stopBtn: "⏹ Stop",
      captionInit: "Live captions active: Click 'Read guide' to hear step-by-step instructions."
    },
    pt: {
      title: "AvalanCert — Certificados Verificáveis na Avalanche",
      guide: "Passo 1: Conecte sua carteira na rede Avalanche Fuji. Passo 2: Emita ou valide o hash do certificado no Snowtrace.",
      readBtn: "🔊 Ler guia",
      stopBtn: "⏹ Parar",
      captionInit: "Legendas ativas: Clique em 'Ler guia' para ouvir as instruções passo a passo."
    }
  };

  let currentLang = "es";

  // Barra flotante de accesibilidad + idiomas + subtítulos
  const bar = document.createElement("div");
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Accesibilidad e Idioma");
  bar.style.cssText =
    "position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#111827;color:#f9fafb;border-top:2px solid #e84142;padding:10px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-family:system-ui,sans-serif;font-size:14px;";

  bar.innerHTML = `
    <div id="avc-caption" role="status" aria-live="polite" style="flex:1;min-width:240px;font-weight:500;">
      ${dict.es.captionInit}
    </div>
    <div style="display:flex;gap:8px;align-items:center;">
      <select id="avc-lang" aria-label="Seleccionar idioma" style="background:#1f2937;color:#fff;border:1px solid #4b5563;border-radius:6px;padding:6px 10px;cursor:pointer;">
        <option value="es">🇨🇱 Español</option>
        <option value="en">🇺🇸 English</option>
        <option value="pt">🇧🇷 Português</option>
      </select>
      <button id="avc-speak" type="button" style="background:#e84142;color:#fff;border:none;border-radius:6px;padding:6px 12px;font-weight:600;cursor:pointer;">
        ${dict.es.readBtn}
      </button>
      <button id="avc-stop" type="button" style="background:#374151;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">
        ${dict.es.stopBtn}
      </button>
    </div>
  `;

  document.body.appendChild(bar);
  document.body.style.paddingBottom = "72px";

  const captionEl = document.getElementById("avc-caption");
  const langSelect = document.getElementById("avc-lang");
  const speakBtn = document.getElementById("avc-speak");
  const stopBtn = document.getElementById("avc-stop");

  function announce(text) {
    captionEl.textContent = text;
    if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = { es: "es-ES", en: "en-US", pt: "pt-BR" };
    utter.lang = voices[currentLang] || "es-ES";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  langSelect.addEventListener("change", (e) => {
    currentLang = e.target.value;
    document.documentElement.lang = currentLang;
    document.title = dict[currentLang].title;
    speakBtn.textContent = dict[currentLang].readBtn;
    stopBtn.textContent = dict[currentLang].stopBtn;
    announce(dict[currentLang].captionInit);
  });

  speakBtn.addEventListener("click", () => announce(dict[currentLang].guide));
  stopBtn.addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  // Exponer función global por si tus botones existentes quieren narrar eventos
  window.avalanCertAnnounce = announce;
})();
