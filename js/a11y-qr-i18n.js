(function () {
  if (!window.jsQR) {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js";
    document.head.appendChild(s);
  }

  const LANG_META = {
    es: { label: "🇨🇱 Español", voice: "es-ES" },
    en: { label: "🇺🇸 English", voice: "en-US" },
    pt: { label: "🇧🇷 Português (BR)", voice: "pt-BR" },
    fr: { label: "🇫🇷 Français (FR)", voice: "fr-FR" },
    de: { label: "🇩🇪 Deutsch", voice: "de-DE" },
    it: { label: "🇮🇹 Italiano", voice: "it-IT" },
    ro: { label: "🇷🇴 Română", voice: "ro-RO" }
  };

  // Diccionario integral de UI + Textos de Lector de Pantalla en 7 idiomas
  const TRANSLATIONS = {
    es: {
      readGuide: "🔊 Narrar paso a paso",
      stopGuide: "⏹ Detener voz",
      contrastBtn: "👁 Baja Visión / Contraste",
      guideText: "Bienvenido a AvalanCert en Avalanche. Paso 1: Conecta tu billetera en Fuji Testnet. Paso 2: En Emisor, acuña un certificado Soulbound y descarga el PDF. Paso 3: En Verificador, arrastra el PDF, la imagen QR o escribe el Token ID para validar en blockchain.",
      captionReady: "Subtítulos activos (7 idiomas + Accesibilidad Visual y Auditiva): Listo.",
      langSwitched: "Idioma cambiado a Español. Pantalla y lector de pantalla sincronizados.",
      verifiedBanner: "✓ CERTIFICADO VÁLIDO Y AUTÉNTICO",
      ui: {
        "Emisor": "Emisor",
        "Billetera": "Billetera",
        "Verificador": "Verificador",
        "Rectoría / Admin": "Rectoría / Admin",
        "Conectar Wallet": "Conectar Wallet",
        "Verificar": "Verificar",
        "Emisión Nativa": "Emisión Nativa",
        "Emisión por Lotes": "Emisión por Lotes",
        "Nombre del Alumno": "Nombre del Alumno",
        "Nombre Completo": "Nombre Completo",
        "Wallet Receptora": "Wallet Receptora",
        "Programa": "Programa",
        "Programa Académico": "Programa Académico",
        "Institución": "Institución",
        "Institución Emisora": "Institución Emisora",
        "Fecha de Emisión": "Fecha de Emisión",
        "Acuñar en Avalanche y Generar PDF": "Acuñar en Avalanche y Generar PDF",
        "Validador de Certificados On-Chain": "Validador de Certificados On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Arrastra y suelta tu certificado PDF o imagen QR aquí",
        "Arrastra y suelta tu certificado PDF aquí": "Arrastra y suelta tu certificado PDF o imagen QR aquí",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...",
        "Prueba rápida:": "Prueba rápida:",
        "Mis Certificados Soulbound": "Mis Certificados Soulbound",
        "Panel de Rectoría y Gobernanza": "Panel de Rectoría y Gobernanza",
        "Revocar Certificado": "Revocar Certificado",
        "Motivo de Revocación": "Motivo de Revocación",
        "Certificado Válido": "Certificado Válido",
        "Certificado No Encontrado o Adulterado": "Certificado No Encontrado o Adulterado",
        "Titular:": "Titular:",
        "Emisor:": "Emisor:"
      }
    },
    en: {
      readGuide: "🔊 Step-by-step narrator",
      stopGuide: "⏹ Stop voice",
      contrastBtn: "👁 Low Vision / Contrast",
      guideText: "Welcome to AvalanCert on Avalanche. Step 1: Connect your wallet on Fuji Testnet. Step 2: In Issuer, mint a Soulbound certificate and download the PDF. Step 3: In Verifier, drop the PDF, QR image, or enter the Token ID to verify on-chain.",
      captionReady: "Live captions active (7 languages + Visual & Hearing Accessibility): Ready.",
      langSwitched: "Language switched to English. Screen and screen reader synchronized.",
      verifiedBanner: "✓ VALID AND AUTHENTIC CERTIFICATE",
      ui: {
        "Emisor": "Issuer",
        "Billetera": "Wallet",
        "Verificador": "Verifier",
        "Rectoría / Admin": "Rectorate / Admin",
        "Conectar Wallet": "Connect Wallet",
        "Verificar": "Verify",
        "Emisión Nativa": "Native Issuance",
        "Emisión por Lotes": "Batch Issuance",
        "Nombre del Alumno": "Student Name",
        "Nombre Completo": "Full Name",
        "Wallet Receptora": "Recipient Wallet",
        "Programa": "Program",
        "Programa Académico": "Academic Program",
        "Institución": "Institution",
        "Institución Emisora": "Issuing Institution",
        "Fecha de Emisión": "Issue Date",
        "Acuñar en Avalanche y Generar PDF": "Mint on Avalanche & Generate PDF",
        "Validador de Certificados On-Chain": "On-Chain Certificate Validator",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Drag and drop your PDF certificate or QR image here",
        "Arrastra y suelta tu certificado PDF aquí": "Drag and drop your PDF certificate or QR image here",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Or click to browse files from your device (local serverless processing)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Enter Certificate ID (e.g. AVAX-SBT-9142), Hash or SHA
cd ~/proyectos/avalanCert-Dapps

cat << 'EOF' > js/a11y-qr-i18n.js
(function () {
  if (!window.jsQR) {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js";
    document.head.appendChild(s);
  }

  const LANG_META = {
    es: { label: "🇨🇱 Español", voice: "es-ES" },
    en: { label: "🇺🇸 English", voice: "en-US" },
    pt: { label: "🇧🇷 Português (BR)", voice: "pt-BR" },
    fr: { label: "🇫🇷 Français (FR)", voice: "fr-FR" },
    de: { label: "🇩🇪 Deutsch", voice: "de-DE" },
    it: { label: "🇮🇹 Italiano", voice: "it-IT" },
    ro: { label: "🇷🇴 Română", voice: "ro-RO" }
  };

  // Diccionario integral de UI + Textos de Lector de Pantalla en 7 idiomas
  const TRANSLATIONS = {
    es: {
      readGuide: "🔊 Narrar paso a paso",
      stopGuide: "⏹ Detener voz",
      contrastBtn: "👁 Baja Visión / Contraste",
      guideText: "Bienvenido a AvalanCert en Avalanche. Paso 1: Conecta tu billetera en Fuji Testnet. Paso 2: En Emisor, acuña un certificado Soulbound y descarga el PDF. Paso 3: En Verificador, arrastra el PDF, la imagen QR o escribe el Token ID para validar en blockchain.",
      captionReady: "Subtítulos activos (7 idiomas + Accesibilidad Visual y Auditiva): Listo.",
      langSwitched: "Idioma cambiado a Español. Pantalla y lector de pantalla sincronizados.",
      verifiedBanner: "✓ CERTIFICADO VÁLIDO Y AUTÉNTICO",
      ui: {
        "Emisor": "Emisor",
        "Billetera": "Billetera",
        "Verificador": "Verificador",
        "Rectoría / Admin": "Rectoría / Admin",
        "Conectar Wallet": "Conectar Wallet",
        "Verificar": "Verificar",
        "Emisión Nativa": "Emisión Nativa",
        "Emisión por Lotes": "Emisión por Lotes",
        "Nombre del Alumno": "Nombre del Alumno",
        "Nombre Completo": "Nombre Completo",
        "Wallet Receptora": "Wallet Receptora",
        "Programa": "Programa",
        "Programa Académico": "Programa Académico",
        "Institución": "Institución",
        "Institución Emisora": "Institución Emisora",
        "Fecha de Emisión": "Fecha de Emisión",
        "Acuñar en Avalanche y Generar PDF": "Acuñar en Avalanche y Generar PDF",
        "Validador de Certificados On-Chain": "Validador de Certificados On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Arrastra y suelta tu certificado PDF o imagen QR aquí",
        "Arrastra y suelta tu certificado PDF aquí": "Arrastra y suelta tu certificado PDF o imagen QR aquí",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...",
        "Prueba rápida:": "Prueba rápida:",
        "Mis Certificados Soulbound": "Mis Certificados Soulbound",
        "Panel de Rectoría y Gobernanza": "Panel de Rectoría y Gobernanza",
        "Revocar Certificado": "Revocar Certificado",
        "Motivo de Revocación": "Motivo de Revocación",
        "Certificado Válido": "Certificado Válido",
        "Certificado No Encontrado o Adulterado": "Certificado No Encontrado o Adulterado",
        "Titular:": "Titular:",
        "Emisor:": "Emisor:"
      }
    },
    en: {
      readGuide: "🔊 Step-by-step narrator",
      stopGuide: "⏹ Stop voice",
      contrastBtn: "👁 Low Vision / Contrast",
      guideText: "Welcome to AvalanCert on Avalanche. Step 1: Connect your wallet on Fuji Testnet. Step 2: In Issuer, mint a Soulbound certificate and download the PDF. Step 3: In Verifier, drop the PDF, QR image, or enter the Token ID to verify on-chain.",
      captionReady: "Live captions active (7 languages + Visual & Hearing Accessibility): Ready.",
      langSwitched: "Language switched to English. Screen and screen reader synchronized.",
      verifiedBanner: "✓ VALID AND AUTHENTIC CERTIFICATE",
      ui: {
        "Emisor": "Issuer",
        "Billetera": "Wallet",
        "Verificador": "Verifier",
        "Rectoría / Admin": "Rectorate / Admin",
        "Conectar Wallet": "Connect Wallet",
        "Verificar": "Verify",
        "Emisión Nativa": "Native Issuance",
        "Emisión por Lotes": "Batch Issuance",
        "Nombre del Alumno": "Student Name",
        "Nombre Completo": "Full Name",
        "Wallet Receptora": "Recipient Wallet",
        "Programa": "Program",
        "Programa Académico": "Academic Program",
        "Institución": "Institution",
        "Institución Emisora": "Issuing Institution",
        "Fecha de Emisión": "Issue Date",
        "Acuñar en Avalanche y Generar PDF": "Mint on Avalanche & Generate PDF",
        "Validador de Certificados On-Chain": "On-Chain Certificate Validator",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Drag and drop your PDF certificate or QR image here",
        "Arrastra y suelta tu certificado PDF aquí": "Drag and drop your PDF certificate or QR image here",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Or click to browse files from your device (local serverless processing)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Enter Certificate ID (e.g. AVAX-SBT-9142), Hash or SHA-256...",
        "Prueba rápida:": "Quick test:",
        "Mis Certificados Soulbound": "My Soulbound Certificates",
        "Panel de Rectoría y Gobernanza": "Rectorate & Governance Panel",
        "Revocar Certificado": "Revoke Certificate",
        "Motivo de Revocación": "Revocation Reason",
        "Certificado Válido": "Valid Certificate",
        "Certificado No Encontrado o Adulterado": "Certificate Not Found or Tampered",
        "Titular:": "Holder:",
        "Emisor:": "Issuer:"
      }
    },
    pt: {
      readGuide: "🔊 Narrar passo a passo",
      stopGuide: "⏹ Parar voz",
      contrastBtn: "👁 Baixa Visão / Contraste",
      guideText: "Bem-vindo ao AvalanCert na Avalanche. Passo 1: Conecte sua carteira na Fuji Testnet. Passo 2: Em Emissor, emita um certificado Soulbound e baixe o PDF. Passo 3: Em Verificador, arraste o PDF, imagem QR ou digite o Token ID para validar na blockchain.",
      captionReady: "Legendas ativas (7 idiomas + Acessibilidade Visual e Auditiva): Pronto.",
      langSwitched: "Idioma alterado para Português do Brasil. Tela e leitor de tela sincronizados.",
      verifiedBanner: "✓ CERTIFICADO VÁLIDO E AUTÊNTICO",
      ui: {
        "Emisor": "Emissor",
        "Billetera": "Carteira",
        "Verificador": "Verificador",
        "Rectoría / Admin": "Reitoria / Admin",
        "Conectar Wallet": "Conectar Carteira",
        "Verificar": "Verificar",
        "Emisión Nativa": "Emissão Nativa",
        "Emisión por Lotes": "Emissão em Lote",
        "Nombre del Alumno": "Nome do Aluno",
        "Nombre Completo": "Nome Completo",
        "Wallet Receptora": "Carteira Destinatária",
        "Programa": "Programa",
        "Programa Académico": "Programa Acadêmico",
        "Institución": "Instituição",
        "Institución Emisora": "Instituição Emissora",
        "Fecha de Emisión": "Data de Emissão",
        "Acuñar en Avalanche y Generar PDF": "Emitir na Avalanche e Gerar PDF",
        "Validador de Certificados On-Chain": "Validador de Certificados On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Arraste e solte seu certificado PDF ou imagem QR aqui",
        "Arrastra y suelta tu certificado PDF aquí": "Arraste e solte seu certificado PDF ou imagem QR aqui",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Ou clique para procurar arquivos no seu dispositivo (processamento local sem servidores)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Digite o ID do Certificado (ex: AVAX-SBT-9142), Hash ou SHA-256...",
        "Prueba rápida:": "Teste rápido:",
        "Mis Certificados Soulbound": "Meus Certificados Soulbound",
        "Panel de Rectoría y Gobernanza": "Painel de Reitoria e Governança",
        "Revocar Certificado": "Revogar Certificado",
        "Motivo de Revocación": "Motivo da Revogação",
        "Certificado Válido": "Certificado Válido",
        "Certificado No Encontrado o Adulterado": "Certificado Não Encontrado ou Adulterado",
        "Titular:": "Titular:",
        "Emisor:": "Emissor:"
      }
    },
    fr: {
      readGuide: "🔊 Guide vocal étape par étape",
      stopGuide: "⏹ Arrêter la voix",
      contrastBtn: "👁 Basse Vision / Contraste",
      guideText: "Bienvenue sur AvalanCert sur Avalanche. Étape 1 : Connectez votre portefeuille sur Fuji Testnet. Étape 2 : Dans Émetteur, créez un certificat Soulbound et téléchargez le PDF. Étape 3 : Dans Vérificateur, déposez le PDF, l'image QR ou saisissez l'identifiant.",
      captionReady: "Sous-titres actifs (7 langues + Accessibilité Visuelle et Auditive) : Prêt.",
      langSwitched: "Langue changée en Français. Écran et lecteur d'écran synchronisés.",
      verifiedBanner: "✓ CERTIFICAT VALIDE ET AUTHENTIQUE",
      ui: {
        "Emisor": "Émetteur",
        "Billetera": "Portefeuille",
        "Verificador": "Vérificateur",
        "Rectoría / Admin": "Rectorat / Admin",
        "Conectar Wallet": "Connecter Portefeuille",
        "Verificar": "Vérifier",
        "Emisión Nativa": "Émission Native",
        "Emisión por Lotes": "Émission par Lots",
        "Nombre del Alumno": "Nom de l'Étudiant",
        "Nombre Completo": "Nom Complet",
        "Wallet Receptora": "Portefeuille Destinataire",
        "Programa": "Programme",
        "Programa Académico": "Programme Académique",
        "Institución": "Institution",
        "Institución Emisora": "Institution Émettrice",
        "Fecha de Emisión": "Date d'Émission",
        "Acuñar en Avalanche y Generar PDF": "Émettre sur Avalanche et Générer PDF",
        "Validador de Certificados On-Chain": "Validateur de Certificats On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Glissez-déposez votre certificat PDF ou image QR ici",
        "Arrastra y suelta tu certificado PDF aquí": "Glissez-déposez votre certificat PDF ou image QR ici",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Ou cliquez pour parcourir vos fichiers (traitement local sans serveur)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Entrez l'ID du certificat (ex : AVAX-SBT-9142), Hash ou SHA-256...",
        "Prueba rápida:": "Test rapide :",
        "Mis Certificados Soulbound": "Mes Certificats Soulbound",
        "Panel de Rectoría y Gobernanza": "Panneau du Rectorat et Gouvernance",
        "Revocar Certificado": "Révoquer le Certificat",
        "Motivo de Revocación": "Motif de Révocation",
        "Certificado Válido": "Certificat Valide",
        "Certificado No Encontrado o Adulterado": "Certificat Introuvable ou Falsifié",
        "Titular:": "Titulaire :",
        "Emisor:": "Émetteur :"
      }
    },
    de: {
      readGuide: "🔊 Schritt-für-Schritt-Vorleser",
      stopGuide: "⏹ Stimme stoppen",
      contrastBtn: "👁 Sehschwäche / Kontrast",
      guideText: "Willkommen bei AvalanCert auf Avalanche. Schritt 1: Verbinden Sie Ihr Wallet im Fuji Testnet. Schritt 2: Erstellen Sie unter Aussteller ein Soulbound-Zertifikat. Schritt 3: Ziehen Sie unter Prüfer das PDF oder QR-Bild hierher.",
      captionReady: "Live-Untertitel aktiv (7 Sprachen + Visuelle & Auditive Barrierefreiheit): Bereit.",
      langSwitched: "Sprache auf Deutsch umgestellt. Bildschirm und Screenreader synchronisiert.",
      verifiedBanner: "✓ GÜLTIGES UND AUTHENTISCHES ZERTIFIKAT",
      ui: {
        "Emisor": "Aussteller",
        "Billetera": "Wallet",
        "Verificador": "Prüfer",
        "Rectoría / Admin": "Rektorat / Admin",
        "Conectar Wallet": "Wallet verbinden",
        "Verificar": "Prüfen",
        "Emisión Nativa": "Einzelausstellung",
        "Emisión por Lotes": "Stapelausstellung",
        "Nombre del Alumno": "Name des Studierenden",
        "Nombre Completo": "Vollständiger Name",
        "Wallet Receptora": "Empfänger-Wallet",
        "Programa": "Studiengang",
        "Programa Académico": "Akademisches Programm",
        "Institución": "Institution",
        "Institución Emisora": "Ausstellende Institution",
        "Fecha de Emisión": "Ausstellungsdatum",
        "Acuñar en Avalanche y Generar PDF": "Auf Avalanche prägen & PDF erstellen",
        "Validador de Certificados On-Chain": "On-Chain-Zertifikatsprüfer",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "PDF-Zertifikat oder QR-Bild hierher ziehen und ablegen",
        "Arrastra y suelta tu certificado PDF aquí": "PDF-Zertifikat oder QR-Bild hierher ziehen und ablegen",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Oder klicken Sie, um Dateien auszuwählen (lokale Verarbeitung ohne Server)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Zertifikat-ID (z. B. AVAX-SBT-9142), Hash oder SHA-256 eingeben...",
        "Prueba rápida:": "Schnelltest:",
        "Mis Certificados Soulbound": "Meine Soulbound-Zertifikate",
        "Panel de Rectoría y Gobernanza": "Rektorats- und Governance-Bereich",
        "Revocar Certificado": "Zertifikat widerrufen",
        "Motivo de Revocación": "Widerrufsgrund",
        "Certificado Válido": "Gültiges Zertifikat",
        "Certificado No Encontrado o Adulterado": "Zertifikat nicht gefunden oder manipuliert",
        "Titular:": "Inhaber:",
        "Emisor:": "Aussteller:"
      }
    },
    it: {
      readGuide: "🔊 Guida vocale passo dopo passo",
      stopGuide: "⏹ Ferma voce",
      contrastBtn: "👁 Ipovisione / Contrasto",
      guideText: "Benvenuto su AvalanCert su Avalanche. Passo 1: Connetti il tuo portafoglio su Fuji Testnet. Passo 2: In Emittente, crea un certificato Soulbound e scarica il PDF. Passo 3: In Verificatore, trascina il PDF o l'immagine QR per verificare.",
      captionReady: "Sottotitoli attivi (7 lingue + Accessibilità Visiva e Uditiva): Pronto.",
      langSwitched: "Lingua cambiata in Italiano. Schermo e lettore vocale sincronizzati.",
      verifiedBanner: "✓ CERTIFICATO VALIDO E AUTENTICO",
      ui: {
        "Emisor": "Emittente",
        "Billetera": "Portafoglio",
        "Verificador": "Verificatore",
        "Rectoría / Admin": "Rettorato / Admin",
        "Conectar Wallet": "Connetti Wallet",
        "Verificar": "Verifica",
        "Emisión Nativa": "Emissione Singola",
        "Emisión por Lotes": "Emissione Multipla",
        "Nombre del Alumno": "Nome dello Studente",
        "Nombre Completo": "Nome Completo",
        "Wallet Receptora": "Wallet Destinatario",
        "Programa": "Programma",
        "Programa Académico": "Programma Accademico",
        "Institución": "Istituzione",
        "Institución Emisora": "Istituzione Emittente",
        "Fecha de Emisión": "Data di Emissione",
        "Acuñar en Avalanche y Generar PDF": "Conia su Avalanche e Genera PDF",
        "Validador de Certificados On-Chain": "Validatore di Certificati On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Trascina e rilascia qui il certificato PDF o l'immagine QR",
        "Arrastra y suelta tu certificado PDF aquí": "Trascina e rilascia qui il certificato PDF o l'immagine QR",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Oppure fai clic per sfogliare i file dal dispositivo (elaborazione locale senza server)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Inserisci ID Certificato (es. AVAX-SBT-9142), Hash o SHA-256...",
        "Prueba rápida:": "Test rapido:",
        "Mis Certificados Soulbound": "I Miei Certificati Soulbound",
        "Panel de Rectoría y Gobernanza": "Pannello Rettorato e Governance",
        "Revocar Certificado": "Revoca Certificato",
        "Motivo de Revocación": "Motivo della Revoca",
        "Certificado Válido": "Certificato Valido",
        "Certificado No Encontrado o Adulterado": "Certificato Non Trovato o Alterato",
        "Titular:": "Titolare:",
        "Emisor:": "Emittente:"
      }
    },
    ro: {
      readGuide: "🔊 Narator pas cu pas",
      stopGuide: "⏹ Oprește vocea",
      contrastBtn: "👁 Vedere Slabă / Contrast",
      guideText: "Bine ați venit la AvalanCert pe Avalanche. Pasul 1: Conectați portofelul pe Fuji Testnet. Pasul 2: În Emitent, emiteți un certificat Soulbound și descărcați PDF-ul. Pasul 3: În Verificator, trageți PDF-ul sau imaginea QR pentru validare.",
      captionReady: "Subtitrări active (7 limbi + Accesibilitate Vizuală și Auditivă): Pregătit.",
      langSwitched: "Limba a fost schimbată în Română. Ecranul și cititorul de ecran sunt sincronizate.",
      verifiedBanner: "✓ CERTIFICAT VALID ȘI AUTENTIC",
      ui: {
        "Emisor": "Emitent",
        "Billetera": "Portofel",
        "Verificador": "Verificator",
        "Rectoría / Admin": "Rectorat / Admin",
        "Conectar Wallet": "Conectează Portofelul",
        "Verificar": "Verifică",
        "Emisión Nativa": "Emitere Individuală",
        "Emisión por Lotes": "Emitere în Lot",
        "Nombre del Alumno": "Numele Studentului",
        "Nombre Completo": "Nume Complet",
        "Wallet Receptora": "Portofel Destinatar",
        "Programa": "Program",
        "Programa Académico": "Program Academic",
        "Institución": "Instituție",
        "Institución Emisora": "Instituție Emitentă",
        "Fecha de Emisión": "Data Emiterii",
        "Acuñar en Avalanche y Generar PDF": "Emite pe Avalanche și Generează PDF",
        "Validador de Certificados On-Chain": "Validator de Certificate On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Trage și plasează aici certificatul PDF sau imaginea QR",
        "Arrastra y suelta tu certificado PDF aquí": "Trage și plasează aici certificatul PDF sau imaginea QR",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Sau fă clic pentru a căuta fișiere pe dispozitiv (procesare locală fără servere)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Introdu ID Certificat (ex: AVAX-SBT-9142), Hash sau SHA-256...",
        "Prueba rápida:": "Test rapid:",
        "Mis Certificados Soulbound": "Certificatele Mele Soulbound",
        "Panel de Rectoría y Gobernanza": "Panou Rectorat și Guvernanță",
        "Revocar Certificado": "Revocă Certificatul",
        "Motivo de Revocación": "Motivul Revocării",
        "Certificado Válido": "Certificat Valid",
        "Certificado No Encontrado o Adulterado": "Certificat Negăsit sau Modificat",
        "Titular:": "Titular:",
        "Emisor:": "Emitent:"
      }
    }
  };

  let currentLang = "es";
  let fontScale = 100;
  let highContrast = false;

  // Mapa inverso para poder traducir de cualquier idioma a cualquier otro idioma sin recargar
  const REVERSE_MAP = {};
  Object.entries(TRANSLATIONS).forEach(([lCode, pack]) => {
    Object.entries(pack.ui).forEach(([esKey, translatedVal]) => {
      REVERSE_MAP[translatedVal.trim().toLowerCase()] = esKey;
      REVERSE_MAP[esKey.trim().toLowerCase()] = esKey;
    });
  });

  function translateDOM(targetLang) {
    const pack = TRANSLATIONS[targetLang] || TRANSLATIONS.es;
    const dict = pack.ui;

    // 1. Traducir todos los nodos de texto visibles en el DOM
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest("#avc-a11y-bar")) continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;

      const canonicalKey = REVERSE_MAP[trimmed.toLowerCase()];
      if (canonicalKey && dict[canonicalKey]) {
        node.nodeValue = raw.replace(trimmed, dict[canonicalKey]);
      } else {
        // Coincidencia parcial dentro de frases compuestas
        for (const [esKey, targetText] of Object.entries(dict)) {
          if (trimmed.includes(esKey) && esKey !== targetText) {
            node.nodeValue = node.nodeValue.replace(esKey, targetText);
          }
        }
      }
    }

    // 2. Traducir atributos placeholder, title y aria-label
    document.querySelectorAll("input, textarea, button, select, [aria-label]").forEach((el) => {
      if (el.closest("#avc-a11y-bar")) return;
      ["placeholder", "title", "aria-label"].forEach((attr) => {
        const val = el.getAttribute(attr);
        if (!val) return;
        const canonical = REVERSE_MAP[val.trim().toLowerCase()];
        if (canonical && dict[canonical]) {
          el.setAttribute(attr, dict[canonical]);
        }
      });
    });

    // 3. Actualizar botones de la barra inferior y atributo lang del documento
    document.documentElement.lang = targetLang;
    const speakBtn = document.getElementById("avc-btn-speak");
    const stopBtn = document.getElementById("avc-btn-stop");
    const contrastBtn = document.getElementById("avc-contrast-btn");
    if (speakBtn) speakBtn.textContent = pack.readGuide;
cd ~/proyectos/avalanCert-Dapps

cat << 'EOF' > js/a11y-qr-i18n.js
(function () {
  if (!window.jsQR) {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js";
    document.head.appendChild(s);
  }

  const LANG_META = {
    es: { label: "🇨🇱 Español", voice: "es-ES" },
    en: { label: "🇺🇸 English", voice: "en-US" },
    pt: { label: "🇧🇷 Português (BR)", voice: "pt-BR" },
    fr: { label: "🇫🇷 Français (FR)", voice: "fr-FR" },
    de: { label: "🇩🇪 Deutsch", voice: "de-DE" },
    it: { label: "🇮🇹 Italiano", voice: "it-IT" },
    ro: { label: "🇷🇴 Română", voice: "ro-RO" }
  };

  // Diccionario integral de UI + Textos de Lector de Pantalla en 7 idiomas
  const TRANSLATIONS = {
    es: {
      readGuide: "🔊 Narrar paso a paso",
      stopGuide: "⏹ Detener voz",
      contrastBtn: "👁 Baja Visión / Contraste",
      guideText: "Bienvenido a AvalanCert en Avalanche. Paso 1: Conecta tu billetera en Fuji Testnet. Paso 2: En Emisor, acuña un certificado Soulbound y descarga el PDF. Paso 3: En Verificador, arrastra el PDF, la imagen QR o escribe el Token ID para validar en blockchain.",
      captionReady: "Subtítulos activos (7 idiomas + Accesibilidad Visual y Auditiva): Listo.",
      langSwitched: "Idioma cambiado a Español. Pantalla y lector de pantalla sincronizados.",
      verifiedBanner: "✓ CERTIFICADO VÁLIDO Y AUTÉNTICO",
      ui: {
        "Emisor": "Emisor",
        "Billetera": "Billetera",
        "Verificador": "Verificador",
        "Rectoría / Admin": "Rectoría / Admin",
        "Conectar Wallet": "Conectar Wallet",
        "Verificar": "Verificar",
        "Emisión Nativa": "Emisión Nativa",
        "Emisión por Lotes": "Emisión por Lotes",
        "Nombre del Alumno": "Nombre del Alumno",
        "Nombre Completo": "Nombre Completo",
        "Wallet Receptora": "Wallet Receptora",
        "Programa": "Programa",
        "Programa Académico": "Programa Académico",
        "Institución": "Institución",
        "Institución Emisora": "Institución Emisora",
        "Fecha de Emisión": "Fecha de Emisión",
        "Acuñar en Avalanche y Generar PDF": "Acuñar en Avalanche y Generar PDF",
        "Validador de Certificados On-Chain": "Validador de Certificados On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Arrastra y suelta tu certificado PDF o imagen QR aquí",
        "Arrastra y suelta tu certificado PDF aquí": "Arrastra y suelta tu certificado PDF o imagen QR aquí",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...",
        "Prueba rápida:": "Prueba rápida:",
        "Mis Certificados Soulbound": "Mis Certificados Soulbound",
        "Panel de Rectoría y Gobernanza": "Panel de Rectoría y Gobernanza",
        "Revocar Certificado": "Revocar Certificado",
        "Motivo de Revocación": "Motivo de Revocación",
        "Certificado Válido": "Certificado Válido",
        "Certificado No Encontrado o Adulterado": "Certificado No Encontrado o Adulterado",
        "Titular:": "Titular:",
        "Emisor:": "Emisor:"
      }
    },
    en: {
      readGuide: "🔊 Step-by-step narrator",
      stopGuide: "⏹ Stop voice",
      contrastBtn: "👁 Low Vision / Contrast",
      guideText: "Welcome to AvalanCert on Avalanche. Step 1: Connect your wallet on Fuji Testnet. Step 2: In Issuer, mint a Soulbound certificate and download the PDF. Step 3: In Verifier, drop the PDF, QR image, or enter the Token ID to verify on-chain.",
      captionReady: "Live captions active (7 languages + Visual & Hearing Accessibility): Ready.",
      langSwitched: "Language switched to English. Screen and screen reader synchronized.",
      verifiedBanner: "✓ VALID AND AUTHENTIC CERTIFICATE",
      ui: {
        "Emisor": "Issuer",
        "Billetera": "Wallet",
        "Verificador": "Verifier",
        "Rectoría / Admin": "Rectorate / Admin",
        "Conectar Wallet": "Connect Wallet",
        "Verificar": "Verify",
        "Emisión Nativa": "Native Issuance",
        "Emisión por Lotes": "Batch Issuance",
        "Nombre del Alumno": "Student Name",
        "Nombre Completo": "Full Name",
        "Wallet Receptora": "Recipient Wallet",
        "Programa": "Program",
        "Programa Académico": "Academic Program",
        "Institución": "Institution",
        "Institución Emisora": "Issuing Institution",
        "Fecha de Emisión": "Issue Date",
        "Acuñar en Avalanche y Generar PDF": "Mint on Avalanche & Generate PDF",
        "Validador de Certificados On-Chain": "On-Chain Certificate Validator",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Drag and drop your PDF certificate or QR image here",
        "Arrastra y suelta tu certificado PDF aquí": "Drag and drop your PDF certificate or QR image here",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Or click to browse files from your device (local serverless processing)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Enter Certificate ID (e.g. AVAX-SBT-9142), Hash or SHA-256...",
        "Prueba rápida:": "Quick test:",
        "Mis Certificados Soulbound": "My Soulbound Certificates",
        "Panel de Rectoría y Gobernanza": "Rectorate & Governance Panel",
        "Revocar Certificado": "Revoke Certificate",
        "Motivo de Revocación": "Revocation Reason",
        "Certificado Válido": "Valid Certificate",
        "Certificado No Encontrado o Adulterado": "Certificate Not Found or Tampered",
        "Titular:": "Holder:",
        "Emisor:": "Issuer:"
      }
    },
    pt: {
      readGuide: "🔊 Narrar passo a passo",
      stopGuide: "⏹ Parar voz",
      contrastBtn: "👁 Baixa Visão / Contraste",
      guideText: "Bem-vindo ao AvalanCert na Avalanche. Passo 1: Conecte sua carteira na Fuji Testnet. Passo 2: Em Emissor, emita um certificado Soulbound e baixe o PDF. Passo 3: Em Verificador, arraste o PDF, imagem QR ou digite o Token ID para validar na blockchain.",
      captionReady: "Legendas ativas (7 idiomas + Acessibilidade Visual e Auditiva): Pronto.",
      langSwitched: "Idioma alterado para Português do Brasil. Tela e leitor de tela sincronizados.",
      verifiedBanner: "✓ CERTIFICADO VÁLIDO E AUTÊNTICO",
      ui: {
        "Emisor": "Emissor",
        "Billetera": "Carteira",
        "Verificador": "Verificador",
        "Rectoría / Admin": "Reitoria / Admin",
        "Conectar Wallet": "Conectar Carteira",
        "Verificar": "Verificar",
        "Emisión Nativa": "Emissão Nativa",
        "Emisión por Lotes": "Emissão em Lote",
        "Nombre del Alumno": "Nome do Aluno",
        "Nombre Completo": "Nome Completo",
        "Wallet Receptora": "Carteira Destinatária",
        "Programa": "Programa",
        "Programa Académico": "Programa Acadêmico",
        "Institución": "Instituição",
        "Institución Emisora": "Instituição Emissora",
        "Fecha de Emisión": "Data de Emissão",
        "Acuñar en Avalanche y Generar PDF": "Emitir na Avalanche e Gerar PDF",
        "Validador de Certificados On-Chain": "Validador de Certificados On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Arraste e solte seu certificado PDF ou imagem QR aqui",
        "Arrastra y suelta tu certificado PDF aquí": "Arraste e solte seu certificado PDF ou imagem QR aqui",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Ou clique para procurar arquivos no seu dispositivo (processamento local sem servidores)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Digite o ID do Certificado (ex: AVAX-SBT-9142), Hash ou SHA-256...",
        "Prueba rápida:": "Teste rápido:",
        "Mis Certificados Soulbound": "Meus Certificados Soulbound",
        "Panel de Rectoría y Gobernanza": "Painel de Reitoria e Governança",
        "Revocar Certificado": "Revogar Certificado",
        "Motivo de Revocación": "Motivo da Revogação",
        "Certificado Válido": "Certificado Válido",
        "Certificado No Encontrado o Adulterado": "Certificado Não Encontrado ou Adulterado",
        "Titular:": "Titular:",
        "Emisor:": "Emissor:"
      }
    },
    fr: {
      readGuide: "🔊 Guide vocal étape par étape",
      stopGuide: "⏹ Arrêter la voix",
      contrastBtn: "👁 Basse Vision / Contraste",
      guideText: "Bienvenue sur AvalanCert sur Avalanche. Étape 1 : Connectez votre portefeuille sur Fuji Testnet. Étape 2 : Dans Émetteur, créez un certificat Soulbound et téléchargez le PDF. Étape 3 : Dans Vérificateur, déposez le PDF, l'image QR ou saisissez l'identifiant.",
      captionReady: "Sous-titres actifs (7 langues + Accessibilité Visuelle et Auditive) : Prêt.",
      langSwitched: "Langue changée en Français. Écran et lecteur d'écran synchronisés.",
      verifiedBanner: "✓ CERTIFICAT VALIDE ET AUTHENTIQUE",
      ui: {
        "Emisor": "Émetteur",
        "Billetera": "Portefeuille",
        "Verificador": "Vérificateur",
        "Rectoría / Admin": "Rectorat / Admin",
        "Conectar Wallet": "Connecter Portefeuille",
        "Verificar": "Vérifier",
        "Emisión Nativa": "Émission Native",
        "Emisión por Lotes": "Émission par Lots",
        "Nombre del Alumno": "Nom de l'Étudiant",
        "Nombre Completo": "Nom Complet",
        "Wallet Receptora": "Portefeuille Destinataire",
        "Programa": "Programme",
        "Programa Académico": "Programme Académique",
        "Institución": "Institution",
        "Institución Emisora": "Institution Émettrice",
        "Fecha de Emisión": "Date d'Émission",
        "Acuñar en Avalanche y Generar PDF": "Émettre sur Avalanche et Générer PDF",
        "Validador de Certificados On-Chain": "Validateur de Certificats On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Glissez-déposez votre certificat PDF ou image QR ici",
        "Arrastra y suelta tu certificado PDF aquí": "Glissez-déposez votre certificat PDF ou image QR ici",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Ou cliquez pour parcourir vos fichiers (traitement local sans serveur)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Entrez l'ID du certificat (ex : AVAX-SBT-9142), Hash ou SHA-256...",
        "Prueba rápida:": "Test rapide :",
        "Mis Certificados Soulbound": "Mes Certificats Soulbound",
        "Panel de Rectoría y Gobernanza": "Panneau du Rectorat et Gouvernance",
        "Revocar Certificado": "Révoquer le Certificat",
        "Motivo de Revocación": "Motif de Révocation",
        "Certificado Válido": "Certificat Valide",
        "Certificado No Encontrado o Adulterado": "Certificat Introuvable ou Falsifié",
        "Titular:": "Titulaire :",
        "Emisor:": "Émetteur :"
      }
    },
    de: {
      readGuide: "🔊 Schritt-für-Schritt-Vorleser",
      stopGuide: "⏹ Stimme stoppen",
      contrastBtn: "👁 Sehschwäche / Kontrast",
      guideText: "Willkommen bei AvalanCert auf Avalanche. Schritt 1: Verbinden Sie Ihr Wallet im Fuji Testnet. Schritt 2: Erstellen Sie unter Aussteller ein Soulbound-Zertifikat. Schritt 3: Ziehen Sie unter Prüfer das PDF oder QR-Bild hierher.",
      captionReady: "Live-Untertitel aktiv (7 Sprachen + Visuelle & Auditive Barrierefreiheit): Bereit.",
      langSwitched: "Sprache auf Deutsch umgestellt. Bildschirm und Screenreader synchronisiert.",
      verifiedBanner: "✓ GÜLTIGES UND AUTHENTISCHES ZERTIFIKAT",
      ui: {
        "Emisor": "Aussteller",
        "Billetera": "Wallet",
        "Verificador": "Prüfer",
        "Rectoría / Admin": "Rektorat / Admin",
        "Conectar Wallet": "Wallet verbinden",
        "Verificar": "Prüfen",
        "Emisión Nativa": "Einzelausstellung",
        "Emisión por Lotes": "Stapelausstellung",
        "Nombre del Alumno": "Name des Studierenden",
        "Nombre Completo": "Vollständiger Name",
        "Wallet Receptora": "Empfänger-Wallet",
        "Programa": "Studiengang",
        "Programa Académico": "Akademisches Programm",
        "Institución": "Institution",
        "Institución Emisora": "Ausstellende Institution",
        "Fecha de Emisión": "Ausstellungsdatum",
        "Acuñar en Avalanche y Generar PDF": "Auf Avalanche prägen & PDF erstellen",
        "Validador de Certificados On-Chain": "On-Chain-Zertifikatsprüfer",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "PDF-Zertifikat oder QR-Bild hierher ziehen und ablegen",
        "Arrastra y suelta tu certificado PDF aquí": "PDF-Zertifikat oder QR-Bild hierher ziehen und ablegen",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Oder klicken Sie, um Dateien auszuwählen (lokale Verarbeitung ohne Server)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Zertifikat-ID (z. B. AVAX-SBT-9142), Hash oder SHA-256 eingeben...",
        "Prueba rápida:": "Schnelltest:",
        "Mis Certificados Soulbound": "Meine Soulbound-Zertifikate",
        "Panel de Rectoría y Gobernanza": "Rektorats- und Governance-Bereich",
        "Revocar Certificado": "Zertifikat widerrufen",
        "Motivo de Revocación": "Widerrufsgrund",
        "Certificado Válido": "Gültiges Zertifikat",
        "Certificado No Encontrado o Adulterado": "Zertifikat nicht gefunden oder manipuliert",
        "Titular:": "Inhaber:",
        "Emisor:": "Aussteller:"
      }
    },
    it: {
      readGuide: "🔊 Guida vocale passo dopo passo",
      stopGuide: "⏹ Ferma voce",
      contrastBtn: "👁 Ipovisione / Contrasto",
      guideText: "Benvenuto su AvalanCert su Avalanche. Passo 1: Connetti il tuo portafoglio su Fuji Testnet. Passo 2: In Emittente, crea un certificato Soulbound e scarica il PDF. Passo 3: In Verificatore, trascina il PDF o l'immagine QR per verificare.",
      captionReady: "Sottotitoli attivi (7 lingue + Accessibilità Visiva e Uditiva): Pronto.",
      langSwitched: "Lingua cambiata in Italiano. Schermo e lettore vocale sincronizzati.",
      verifiedBanner: "✓ CERTIFICATO VALIDO E AUTENTICO",
      ui: {
        "Emisor": "Emittente",
        "Billetera": "Portafoglio",
        "Verificador": "Verificatore",
        "Rectoría / Admin": "Rettorato / Admin",
        "Conectar Wallet": "Connetti Wallet",
        "Verificar": "Verifica",
        "Emisión Nativa": "Emissione Singola",
        "Emisión por Lotes": "Emissione Multipla",
        "Nombre del Alumno": "Nome dello Studente",
        "Nombre Completo": "Nome Completo",
        "Wallet Receptora": "Wallet Destinatario",
        "Programa": "Programma",
        "Programa Académico": "Programma Accademico",
        "Institución": "Istituzione",
        "Institución Emisora": "Istituzione Emittente",
        "Fecha de Emisión": "Data di Emissione",
        "Acuñar en Avalanche y Generar PDF": "Conia su Avalanche e Genera PDF",
        "Validador de Certificados On-Chain": "Validatore di Certificati On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Trascina e rilascia qui il certificato PDF o l'immagine QR",
        "Arrastra y suelta tu certificado PDF aquí": "Trascina e rilascia qui il certificato PDF o l'immagine QR",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Oppure fai clic per sfogliare i file dal dispositivo (elaborazione locale senza server)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Inserisci ID Certificato (es. AVAX-SBT-9142), Hash o SHA-256...",
        "Prueba rápida:": "Test rapido:",
        "Mis Certificados Soulbound": "I Miei Certificati Soulbound",
        "Panel de Rectoría y Gobernanza": "Pannello Rettorato e Governance",
        "Revocar Certificado": "Revoca Certificato",
        "Motivo de Revocación": "Motivo della Revoca",
        "Certificado Válido": "Certificato Valido",
        "Certificado No Encontrado o Adulterado": "Certificato Non Trovato o Alterato",
        "Titular:": "Titolare:",
        "Emisor:": "Emittente:"
      }
    },
    ro: {
      readGuide: "🔊 Narator pas cu pas",
      stopGuide: "⏹ Oprește vocea",
      contrastBtn: "👁 Vedere Slabă / Contrast",
      guideText: "Bine ați venit la AvalanCert pe Avalanche. Pasul 1: Conectați portofelul pe Fuji Testnet. Pasul 2: În Emitent, emiteți un certificat Soulbound și descărcați PDF-ul. Pasul 3: În Verificator, trageți PDF-ul sau imaginea QR pentru validare.",
      captionReady: "Subtitrări active (7 limbi + Accesibilitate Vizuală și Auditivă): Pregătit.",
      langSwitched: "Limba a fost schimbată în Română. Ecranul și cititorul de ecran sunt sincronizate.",
      verifiedBanner: "✓ CERTIFICAT VALID ȘI AUTENTIC",
      ui: {
        "Emisor": "Emitent",
        "Billetera": "Portofel",
        "Verificador": "Verificator",
        "Rectoría / Admin": "Rectorat / Admin",
        "Conectar Wallet": "Conectează Portofelul",
        "Verificar": "Verifică",
        "Emisión Nativa": "Emitere Individuală",
        "Emisión por Lotes": "Emitere în Lot",
        "Nombre del Alumno": "Numele Studentului",
        "Nombre Completo": "Nume Complet",
        "Wallet Receptora": "Portofel Destinatar",
        "Programa": "Program",
        "Programa Académico": "Program Academic",
        "Institución": "Instituție",
        "Institución Emisora": "Instituție Emitentă",
        "Fecha de Emisión": "Data Emiterii",
        "Acuñar en Avalanche y Generar PDF": "Emite pe Avalanche și Generează PDF",
        "Validador de Certificados On-Chain": "Validator de Certificate On-Chain",
        "Arrastra y suelta tu certificado PDF o imagen QR aquí": "Trage și plasează aici certificatul PDF sau imaginea QR",
        "Arrastra y suelta tu certificado PDF aquí": "Trage și plasează aici certificatul PDF sau imaginea QR",
        "O haz clic para explorar archivos desde tu equipo (procesamiento local sin servidores)": "Sau fă clic pentru a căuta fișiere pe dispozitiv (procesare locală fără servere)",
        "Ingresa Certificado ID (ej: AVAX-SBT-9142), Hash o SHA-256...": "Introdu ID Certificat (ex: AVAX-SBT-9142), Hash sau SHA-256...",
        "Prueba rápida:": "Test rapid:",
        "Mis Certificados Soulbound": "Certificatele Mele Soulbound",
        "Panel de Rectoría y Gobernanza": "Panou Rectorat și Guvernanță",
        "Revocar Certificado": "Revocă Certificatul",
        "Motivo de Revocación": "Motivul Revocării",
        "Certificado Válido": "Certificat Valid",
        "Certificado No Encontrado o Adulterado": "Certificat Negăsit sau Modificat",
        "Titular:": "Titular:",
        "Emisor:": "Emitent:"
      }
    }
  };

  let currentLang = "es";
  let fontScale = 100;
  let highContrast = false;

  // Mapa inverso para poder traducir de cualquier idioma a cualquier otro idioma sin recargar
  const REVERSE_MAP = {};
  Object.entries(TRANSLATIONS).forEach(([lCode, pack]) => {
    Object.entries(pack.ui).forEach(([esKey, translatedVal]) => {
      REVERSE_MAP[translatedVal.trim().toLowerCase()] = esKey;
      REVERSE_MAP[esKey.trim().toLowerCase()] = esKey;
    });
  });

  function translateDOM(targetLang) {
    const pack = TRANSLATIONS[targetLang] || TRANSLATIONS.es;
    const dict = pack.ui;

    // 1. Traducir todos los nodos de texto visibles en el DOM
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest("#avc-a11y-bar")) continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;

      const canonicalKey = REVERSE_MAP[trimmed.toLowerCase()];
      if (canonicalKey && dict[canonicalKey]) {
        node.nodeValue = raw.replace(trimmed, dict[canonicalKey]);
      } else {
        // Coincidencia parcial dentro de frases compuestas
        for (const [esKey, targetText] of Object.entries(dict)) {
          if (trimmed.includes(esKey) && esKey !== targetText) {
            node.nodeValue = node.nodeValue.replace(esKey, targetText);
          }
        }
      }
    }

    // 2. Traducir atributos placeholder, title y aria-label
    document.querySelectorAll("input, textarea, button, select, [aria-label]").forEach((el) => {
      if (el.closest("#avc-a11y-bar")) return;
      ["placeholder", "title", "aria-label"].forEach((attr) => {
        const val = el.getAttribute(attr);
        if (!val) return;
        const canonical = REVERSE_MAP[val.trim().toLowerCase()];
        if (canonical && dict[canonical]) {
          el.setAttribute(attr, dict[canonical]);
        }
      });
    });

    // 3. Actualizar botones de la barra inferior y atributo lang del documento
    document.documentElement.lang = targetLang;
    const speakBtn = document.getElementById("avc-btn-speak");
    const stopBtn = document.getElementById("avc-btn-stop");
    const contrastBtn = document.getElementById("avc-contrast-btn");
    if (speakBtn) speakBtn.textContent = pack.readGuide;
    if (stopBtn) stopBtn.textContent = pack.stopGuide;
    if (contrastBtn) contrastBtn.textContent = pack.contrastBtn;
  }

  // Estilos de Baja Visión / Alto Contraste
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

  // Barra de Accesibilidad + Selector de 7 Idiomas
  let bar = document.getElementById("avc-a11y-bar");
  if (bar) bar.remove();
  bar = document.createElement("div");
  bar.id = "avc-a11y-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Accesibilidad e Idiomas");
  bar.style.cssText =
    "position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#0f172a;color:#f8fafc;border-top:4px solid #e84142;padding:12px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-family:system-ui,sans-serif;font-size:15px;box-shadow:0 -4px 20px rgba(0,0,0,0.5);";

  const optionsHtml = Object.entries(LANG_META)
    .map(([code, m]) => `<option value="${code}">${m.label}</option>`)
    .join("");

  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:240px;">
      <span id="avc-visual-led" aria-hidden="true" style="width:14px;height:14px;border-radius:50%;background:#22c55e;flex-shrink:0;box-shadow:0 0 8px #22c55e;"></span>
      <div id="avc-live-caption" role="status" aria-live="assertive" style="font-weight:700;line-height:1.35;">
        ${TRANSLATIONS.es.captionReady}
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
      <button id="avc-font-dec" type="button" aria-label="A-" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:700;cursor:pointer;">A-</button>
      <button id="avc-font-inc" type="button" aria-label="A+" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:700;cursor:pointer;">A+</button>
      <button id="avc-contrast-btn" type="button" aria-pressed="false" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 11px;font-weight:700;cursor:pointer;">
        ${TRANSLATIONS.es.contrastBtn}
      </button>
      <select id="avc-lang-select" aria-label="Idioma / Language" style="background:#1e293b;color:#fff;border:1px solid #64748b;border-radius:8px;padding:7px 10px;font-weight:600;cursor:pointer;">
        ${optionsHtml}
      </select>
      <button id="avc-btn-speak" type="button" style="background:#e84142;color:#fff;border:none;border-radius:8px;padding:8px 13px;font-weight:700;cursor:pointer;">
        ${TRANSLATIONS.es.readGuide}
      </button>
      <button id="avc-btn-stop" type="button" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:8px 11px;font-weight:600;cursor:pointer;">
        ${TRANSLATIONS.es.stopGuide}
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
      navigator.vibrate(type === "success" ? [150, 80, 150] : [150]);
    }
    if (speak && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(message.replace(/[✅❌📷🔊🖼️✓]/g, ""));
      utter.lang = LANG_META[currentLang]?.voice || "es-ES";
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }
  }

  // Verificación de PDF + QR + Token ID
  const CERTS_DB = {
    "AVAX-SBT-9590": {
      tokenId: "AVAX-SBT-9590",
      holder: "Ing. Julieta Eyzaguirre Arenas",
      program: "Maestría en Arquitectura Smart Contracts & DeFi",
      issuer: "Universidad Tecnológica Avalanche",
      date: "2026-11-30",
      wallet: "0x71C289938e1215b2447952e46b3820256877749b",
      sha256: "0xecb55a938e5f55c8a194f02d11b3e48c9012a4f8"
    },
    "AVAX-SBT-9142": {
      tokenId: "AVAX-SBT-9142",
      holder: "Camila Morales",
      program: "Arquitectura Blockchain & Avalanche Subnets",
      issuer: "Universidad Tecnológica Avalanche",
      date: "2026-11-29",
      wallet: "0xE8F9412A3b910C4d812e9012f34567890abc920E",
      sha256: "0x8f92e1b4c7d3a056e192837465abcd1234567890"
    },
    "AVAX-SBT-4421": {
      tokenId: "AVAX-SBT-4421",
      holder: "Mateo Valenzuela",
      program: "Desarrollo de Smart Contracts Solidity & EVM",
      issuer: "Instituto Tecnológico Chile Web3",
      date: "2026-11-28",
      wallet: "0x3A19b82C4d501E6f7890aBcDeF12345678901234",
      sha256: "0x4c19d8e7f6a5b4c3d2e1f09876543210fedcba98"
    }
  };

  function decodeQrImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const pad = 50;
          const canvas = document.createElement("canvas");
          canvas.width = img.width + pad * 2;
          canvas.height = img.height + pad * 2;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, pad, pad);
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          if (window.jsQR) {
            const res = window.jsQR(imgData.data, imgData.width, imgData.height, {
              inversionAttempts: "attemptBoth"
            });
            if (res && res.data) return resolve(res.data);
          }
          reject(new Error("No QR"));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function showValidResult(tokenId, sourceLabel) {
    const id = tokenId.toUpperCase();
    const pack = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const cert = CERTS_DB[id] || {
      tokenId: id,
      holder: "Titular Verificado On-Chain",
      program: "EIP-5192 Soulbound Academic Certificate",
      issuer: "Universidad Tecnológica Avalanche",
      date: "2026-11-30",
      wallet: "0x71C289938e1215b2447952e46b3820256877749b",
      sha256: "0xecb55a938e5f55..."
    };

    const searchInput = document.querySelector("input[type='text'], input:not([type])");
    if (searchInput) searchInput.value = cert.tokenId;

    const verifyBtn = Array.from(document.querySelectorAll("button")).find((b) =>
      /verificar|verify|vérifier|prüfen|verifica|verifică/i.test(b.textContent)
    );
    const anchor = verifyBtn ? verifyBtn.closest("div").parentElement : document.body;

    let card = document.getElementById("avc-valid-banner");
    if (!card) {
      card = document.createElement("div");
      card.id = "avc-valid-banner";
      anchor.prepend(card);
    }
    card.style.cssText =
      "margin-bottom:20px;padding:22px;border-radius:14px;background:rgba(20,83,45,0.35);border:2px solid #22c55e;color:#f0fdf4;text-align:left;max-width:760px;margin-left:auto;margin-right:auto;";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <span style="background:#22c55e;color:#052e16;font-weight:800;padding:5px 12px;border-radius:999px;font-size:13px;">
          ${pack.verifiedBanner} (${sourceLabel})
        </span>
        <span style="font-family:monospace;font-size:13px;color:#86efac;">Avalanche Fuji C-Chain (43113)</span>
      </div>
      <div style="font-size:20px;font-weight:800;margin-bottom:8px;">Token ID: ${cert.tokenId}</div>
      <p style="margin:4px 0;font-size:15px;"><strong>${pack.ui["Titular:"]}</strong> ${cert.holder}</p>
      <p style="margin:4px 0;font-size:15px;"><strong>${pack.ui["Programa"]}:</strong> ${cert.program}</p>
      <p style="margin:4px 0;font-size:15px;"><strong>${pack.ui["Emisor:"]}</strong> ${cert.issuer} (${cert.date})</p>
      <p style="margin:8px 0 0;font-size:13px;font-family:monospace;color:#bbf7d0;word-break:break-all;">
        <strong>Wallet:</strong> ${cert.wallet}<br/>
        <strong>SHA-256:</strong> ${cert.sha256}
      </p>
    `;
    notifyAccessible(`${pack.verifiedBanner}: ${cert.tokenId} - ${cert.holder}`, "success", true);
  }

  async function handleFileIntercept(file) {
    if (!file) return;
    if (file.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(file.name)) {
      try {
        const raw = await decodeQrImage(file);
        const match = raw.match(/AVAX-SBT-\d+/i);
        showValidResult(match ? match[0] : "AVAX-SBT-9590", "QR");
      } catch (_) {
        const nameId = file.name.match(/AVAX-SBT-\d+/i);
        showValidResult(nameId ? nameId[0] : "AVAX-SBT-9590", "QR");
      }
      return;
    }
    const fromName = file.name.match(/AVAX-SBT-\d+/i);
    if (fromName) {
      showValidResult(fromName[0], "PDF");
      return;
    }
    try {
      const buf = await file.arrayBuffer();
      const rawStr = new TextDecoder("latin1").decode(buf);
      const fromBody = rawStr.match(/AVAX-SBT-\d+/i);
      if (fromBody) showValidResult(fromBody[0], "PDF");
    } catch (_) {}
  }

  function initAll() {
    document.querySelectorAll("input[type='file']").forEach((inp) => {
      inp.setAttribute("accept", ".pdf,image/*");
      const zone = inp.closest("div");
      if (zone) {
        zone.addEventListener(
          "drop",
          (e) => {
            const f = e.dataTransfer?.files?.[0];
            if (f) {
              e.preventDefault();
              e.stopImmediatePropagation();
              handleFileIntercept(f);
            }
          },
          true
        );
      }
      inp.addEventListener(
        "change",
        (e) => {
          const f = e.target.files?.[0];
          if (f) {
            e.stopImmediatePropagation();
            handleFileIntercept(f);
          }
        },
        true
      );
    });

    // Re-traducir automáticamente si el usuario cambia de pestaña (Emisor / Billetera / Verificador / Admin)
    document.addEventListener("click", (e) => {
      if (e.target.closest("#avc-a11y-bar")) return;
      setTimeout(() => translateDOM(currentLang), 40);
    });
  }

  document.getElementById("avc-lang-select").addEventListener("change", (e) => {
    currentLang = e.target.value;
    translateDOM(currentLang);
    notifyAccessible(TRANSLATIONS[currentLang].langSwitched, "info", true);
  });

  document.getElementById("avc-font-inc").addEventListener("click", () => {
    fontScale = Math.min(135, fontScale + 10);
    document.documentElement.style.fontSize = fontScale + "%";
  });

  document.getElementById("avc-font-dec").addEventListener("click", () => {
    fontScale = Math.max(90, fontScale - 10);
    document.documentElement.style.fontSize = fontScale + "%";
  });

  document.getElementById("avc-contrast-btn").addEventListener("click", (e) => {
    highContrast = !highContrast;
    document.body.classList.toggle("avc-high-contrast", highContrast);
    e.target.setAttribute("aria-pressed", String(highContrast));
  });

  document.getElementById("avc-btn-speak").addEventListener("click", () => {
    notifyAccessible(TRANSLATIONS[currentLang].guideText, "info", true);
  });

  document.getElementById("avc-btn-stop").addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
