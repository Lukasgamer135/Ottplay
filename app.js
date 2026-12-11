const USB_VENDORS = {
  0x1A86: { name: "WCH CH340 / CH341 USB-Serial", cable: "Cabo ELM327 USB / VAG KKL (Chip CH340)" },
  0x0403: { name: "FTDI FT232R / FT232RL Original", cable: "Cabo Diagnóstico Profissional FTDI" },
  0x067B: { name: "Prolific PL2303 USB-UART", cable: "Cabo OBD2 USB Prolific" },
  0x10C4: { name: "Silicon Labs CP2102 / CP210x", cable: "Cabo OBD2 USB Alta Velocidade CP2102" },
  0x2341: { name: "Arduino / Interface Custom CAN", cable: "Interface Serial Customizada" }
};

const WMI_DATABASE = {
  "9BD": { brand: "FIAT", label: "Fiat Automóveis Brasil (Betim/Goiana)" },
  "935": { brand: "FIAT", label: "Fiat / Stellantis Mercosul" },
  "ZFA": { brand: "FIAT", label: "Fiat Auto Itália (Importado)" },
  "9BW": { brand: "VW", label: "Volkswagen do Brasil (Anchieta/Taubaté/SJP)" },
  "8AW": { brand: "VW", label: "Volkswagen Argentina (Pacheco)" },
  "3VW": { brand: "VW", label: "Volkswagen México (Jetta/Golf/Tiguan)" },
  "WVW": { brand: "VW", label: "Volkswagen Alemanha (Importado)" }
};

const VIN_YEAR_MAP = {
  "8": "2008", "9": "2009", "A": "2010", "B": "2011", "C": "2012",
  "D": "2013", "E": "2014", "F": "2015", "G": "2016", "H": "2017",
  "J": "2018", "K": "2019", "L": "2020", "M": "2021", "N": "2022",
  "P": "2023", "R": "2024", "S": "2025", "T": "2026"
};

const DTC_DATABASE = {
  "P0100": "Falha no circuito do medidor de massa de ar (MAF)",
  "P0101": "Faixa/desempenho incorreto no sensor MAF (sujeira no filamento ou entrada de ar falsa)",
  "P0105": "Falha no circuito do sensor de pressão absoluta do coletor (MAP)",
  "P0106": "Sensor MAP fora de faixa/desempenho (mangueira rachada, TBI sujo ou sensor defeituoso)",
  "P0107": "Entrada baixa no circuito do sensor MAP (curto ao terra ou sinal ausente)",
  "P0108": "Entrada alta no circuito do sensor MAP (curto ao positivo ou falta de vácuo)",
  "P0110": "Falha no circuito do sensor de temperatura do ar admitido (IAT)",
  "P0112": "Sinal baixo no sensor IAT (temperatura lida extremamente alta)",
  "P0113": "Sinal alto no sensor IAT (circuito aberto — sensor desconectado ou fio rompido)",
  "P0115": "Falha no circuito do sensor de temperatura do líquido de arrefecimento (CTS)",
  "P0117": "Sinal baixo no sensor de temperatura da água (curto ao massa)",
  "P0118": "Sinal alto no sensor de temperatura da água (circuito aberto — ventoinha dispara direto)",
  "P0120": "Falha no circuito do sensor de posição da borboleta (TPS) — Pista 1",
  "P0121": "Desempenho incorreto no sensor TPS (trilha gasta no corpo de borboleta)",
  "P0122": "Tensão baixa no sensor de posição da borboleta (TPS)",
  "P0123": "Tensão alta no sensor de posição da borboleta (TPS)",
  "P0128": "Termostato travado aberto (temperatura do motor demora a subir)",
  "P0130": "Falha no circuito da Sonda Lambda (Banco 1, Sensor 1 — Pré-catalisador)",
  "P0131": "Tensão baixa fixa na Sonda Lambda B1S1 (mistura pobre constante ou sonda morta)",
  "P0132": "Tensão alta fixa na Sonda Lambda B1S1 (mistura rica ou curto no chicote)",
  "P0133": "Resposta lenta da Sonda Lambda B1S1 (sensor envelhecido/contaminado)",
  "P0134": "Sem atividade detectada na Sonda Lambda B1S1 (circuito aberto)",
  "P0135": "Falha na resistência de aquecimento da Sonda Lambda Pré-catalisador",
  "P0136": "Falha no circuito da Sonda Lambda (Banco 1, Sensor 2 — Pós-catalisador)",
  "P0141": "Falha na resistência de aquecimento da Sonda Lambda Pós-catalisador",
  "P0170": "Mau funcionamento na correção de combustível (Auto-adaptação A/F no limite)",
  "P0171": "Sistema muito pobre (Entrada falsa de ar, baixa pressão na bomba, bicos entupidos ou erro A/F)",
  "P0172": "Sistema muito rico (Bico gotejando, regulador de pressão travado ou combustível adulterado)",
  "P0190": "Falha no sensor de pressão da flauta de combustível (Motores TSI / MultiJet)",
  "P0201": "Circuito aberto ou curto no bico injetor — Cilindro 1",
  "P0202": "Circuito aberto ou curto no bico injetor — Cilindro 2",
  "P0203": "Circuito aberto ou curto no bico injetor — Cilindro 3",
  "P0204": "Circuito aberto ou curto no bico injetor — Cilindro 4",
  "P0219": "Condição de sobre-rotação do motor registrada na memória",
  "P0221": "Faixa/desempenho incorreto na Pista 2 do corpo de borboleta eletrônico",
  "P0222": "Entrada baixa na Pista 2 do sensor de borboleta (TPS2)",
  "P0223": "Entrada alta na Pista 2 do sensor de borboleta (TPS2)",
  "P0230": "Falha no circuito primário do relé da bomba de combustível",
  "P0234": "Condição de sobrepressão do turbocompressor (Overboost — TSI / T-Jet / MultiJet)",
  "P0299": "Subpressão no turbocompressor (Vazamento de pressurização, válvula N75 ou atuador)",
  "P0300": "Falhas de ignição aleatórias/múltiplas (Velas gastas, cabos, bobina, bicos ou baixa compressão)",
  "P0301": "Falha de combustão (Misfire) detectada no Cilindro 1",
  "P0302": "Falha de combustão (Misfire) detectada no Cilindro 2",
  "P0303": "Falha de combustão (Misfire) detectada no Cilindro 3",
  "P0304": "Falha de combustão (Misfire) detectada no Cilindro 4",
  "P0325": "Falha no circuito do sensor de detonação (KS)",
  "P0335": "Falha no sensor de rotação do virabrequim (CKP) — Sem sinal ou roda fônica danificada",
  "P0336": "Sinal irregular/fora de faixa no sensor de rotação (CKP)",
  "P0340": "Falha no sensor de fase do comando de válvulas (CMP)",
  "P0341": "Sincronismo incorreto entre virabrequim e comando (Correia dentada fora de ponto)",
  "P0351": "Falha no circuito primário/secundário da Bobina de Ignição A (Cilindros 1/4)",
  "P0352": "Falha no circuito primário/secundário da Bobina de Ignição B (Cilindros 2/3)",
  "P0401": "Fluxo insuficiente na válvula EGR (Motores Diesel / MultiJet)",
  "P0420": "Eficiência do catalisador abaixo do limite mínimo (Catalisador saturado ou sonda pós com defeito)",
  "P0441": "Fluxo incorreto no sistema de purga de vapores de combustível (EVAP)",
  "P0443": "Falha elétrica na válvula solenoide de purga do cânister",
  "P0480": "Falha no circuito de acionamento da 1ª velocidade do eletroventilador (Ventoinha)",
  "P0481": "Falha no circuito de acionamento da 2ª velocidade do eletroventilador (Ventoinha)",
  "P0500": "Falha no sinal do sensor de velocidade do veículo (VSS)",
  "P0505": "Falha no sistema de controle da marcha lenta",
  "P0506": "Rotação de marcha lenta abaixo do esperado (TBI sujo ou entrada de ar)",
  "P0507": "Rotação de marcha lenta acima do esperado (Entrada falsa de ar ou borboleta descalibrada)",
  "P0560": "Tensão irregular na alimentação da central eletrônica",
  "P0562": "Tensão baixa no sistema (Bateria descarregada, mau aterramento ou alternador fraco)",
  "P0563": "Tensão alta no sistema (Regulador de voltagem do alternador em curto — acima de 15.5V)",
  "P0601": "Erro de Checksum na memória interna da ECU",
  "P0606": "Falha interna no processador principal da central eletrônica",
  "P0638": "Faixa/desempenho incorreto no atuador do corpo de borboleta eletrônico",
  "P0641": "Falha na linha de referência 5V (Sensor A) — Curto em algum sensor derrubando os 5V",
  "P0651": "Falha na linha de referência 5V (Sensor B)",
  "P2122": "Tensão baixa no sensor D do pedal do acelerador eletrônico",
  "P2127": "Tensão baixa no sensor E do pedal do acelerador eletrônico",
  "P2135": "Correlação incorreta entre Pista 1 e Pista 2 do corpo de borboleta eletrônico",
  "P2138": "Correlação incorreta entre Pista 1 e Pista 2 do pedal do acelerador",
  "P1120": "[FIAT] Falha na pista 1 do sensor de posição da borboleta motorizada",
  "P1121": "[FIAT] Incoerência entre pistas 1 e 2 do corpo de borboleta / Pedal acelerador",
  "P1220": "[FIAT] Falha no atuador do corpo de borboleta (TBI travando ou motor elétrico cansado)",
  "P1300": "[FIAT] Aprendizado da roda fônica não realizado (Acelerar até corte 3x com motor quente)",
  "P1325": "[FIAT] Circuito do sensor de detonação fora de faixa (Motores Fire / Evo / E.torQ)",
  "P1481": "[FIAT] Falha no relé do eletroventilador do radiador",
  "P1555": "[FIAT] Plausibilidade do interruptor do pedal de freio (Luz de freio queimada ou sensor desregulado)",
  "P1600": "[FIAT] Falha na comunicação do Imobilizador (Fiat Code)",
  "P1612": "[FIAT] Falha no relé principal do sistema de injeção eletrônica",
  "P1684": "[FIAT] Corpo de borboleta sem aprendizado de batente mínimo",
  "U1600": "[FIAT] Chave eletrônica não reconhecida pelo sistema Fiat Code / Body Computer",
  "U1601": "[FIAT] Erro de comunicação no barramento Rede CAN (C-CAN)",
  "U1700": "[FIAT] Falha de comunicação entre ECU do motor e Body Computer (BCM)",
  "U1701": "[FIAT] Falha de comunicação entre ECU do motor e câmbio Dualogic",
  "P1128": "[VW] Adaptação de mistura multiplicativa — Sistema muito pobre (Motores EA111 / EA211)",
  "P1136": "[VW] Adaptação de mistura aditiva — Sistema muito pobre em marcha lenta",
  "P1176": "[VW] Correção da Sonda Lambda pós-catalisador no limite máximo",
  "P1338": "[VW] Sensor de fase (Hall G40) — Circuito aberto ou curto ao positivo",
  "P1388": "[VW] Falha interna de monitoramento do acelerador eletrônico (ECU Bosch)",
  "P1504": "[VW] Entrada de ar falsa detectada no sistema de admissão",
  "P1542": "[VW] Sensor de ângulo da borboleta (G187) — Sinal não plausível",
  "P1545": "[VW] Controle da válvula borboleta (J338) — Mau funcionamento mecânico ou sujeira",
  "P1559": "[VW] Falha na adaptação básica do corpo de borboleta (TBI)",
  "P1570": "[VW] Unidade de comando do motor bloqueada pelo Imobilizador",
  "P1649": "[VW] Barramento CAN — Mensagem ausente da unidade de controle do ABS",
  "P1650": "[VW] Barramento CAN — Mensagem ausente do painel de instrumentos",
  "U0100": "Perda de comunicação com o módulo de controle do motor (ECM/PCM)",
  "U0121": "Perda de comunicação com o módulo do freio ABS",
  "U0155": "Perda de comunicação com o painel de instrumentos (Cluster)"
};

const App = (() => {
  let port = null;
  let reader = null;
  let writer = null;
  let isConnected = false;
  let isDemoMode = false;
  let liveInterval = null;
  let serialBuffer = "";
  let lastReadDTCs = [];
  let lastLiveValues = {};
  let telemetryLogRows = [];
  let activeBaudRate = 38400;
  let histRpm = Array(45).fill(0);
  let histMap = Array(45).fill(0);
  let histO2 = Array(45).fill(0);

  window.addEventListener("DOMContentLoaded", () => {
    verifyBrowserEnvironment();
    const savedKey = localStorage.getItem("autodiag_gemini_key");
    if (savedKey) document.getElementById("geminiKey").value = savedKey;
    filterDTCDatabase();
    drawChart();
  });

  // 1. VERIFICAÇÃO DO NAVEGADOR E PERMISSÕES
  async function verifyBrowserEnvironment() {
    const card = document.getElementById("browserCheckCard");
    const icon = document.getElementById("browserStatusIcon");
    const title = document.getElementById("browserStatusTitle");
    const desc = document.getElementById("browserStatusDesc");
    const discB = document.getElementById("disc-browser");
    const discBSub = document.getElementById("disc-browser-sub");

    const isSecure = window.isSecureContext;
    const hasSerial = "serial" in navigator;
    const ua = navigator.userAgent;
    let browserName = "Navegador Desconhecido";
    if (ua.includes("Edg/")) browserName = "Microsoft Edge";
    else if (ua.includes("Chrome/")) browserName = "Google Chrome";
    else if (ua.includes("Firefox/")) browserName = "Mozilla Firefox";
    else if (ua.includes("Safari/")) browserName = "Apple Safari";

    if (!isSecure) {
      card.classList.add("error");
      icon.textContent = "⚠️";
      title.textContent = "Contexto Inseguro (Sem HTTPS)";
      desc.textContent = "A Web Serial API exige HTTPS (GitHub Pages) ou localhost para pedir permissão USB.";
      discB.textContent = browserName + " (Bloqueado)";
      discBSub.textContent = "Exige HTTPS";
      return false;
    }

    if (!hasSerial) {
      card.classList.add("error");
      icon.textContent = "❌";
      title.textContent = browserName + " sem Web Serial";
      desc.textContent = "Este navegador não acessa portas USB. Abra este link no Google Chrome ou Edge no PC.";
      discB.textContent = browserName + " (Incompatível)";
      discBSub.textContent = "Use Chrome ou Edge";
      return false;
    }

    // Verifica portas já autorizadas anteriormente
    let authorizedCount = 0;
    try {
      const ports = await navigator.serial.getPorts();
      authorizedCount = ports.length;
    } catch (e) {}

    card.classList.remove("error");
    icon.textContent = "✅";
    title.textContent = browserName + " Pronto (Web Serial OK)";
    desc.textContent = authorizedCount > 0
      ? `${authorizedCount} cabo(s) USB já autorizado(s) anteriormente.`
      : "Permissão USB será solicitada pelo navegador ao clicar em Conectar.";
    discB.textContent = browserName + " (Compatível)";
    discBSub.textContent = authorizedCount > 0 ? `${authorizedCount} porta(s) autorizada(s)` : "Aguardando permissão do usuário";
    return true;
  }

  function updateBrandTheme() {
    const brand = document.getElementById("brandSelect").value;
    const badge = document.getElementById("brandBadge");
    badge.textContent = brand;
    badge.className = "tag-brand";
    if (brand === "FIAT") badge.classList.add("fiat");
    if (brand === "VW") badge.classList.add("vw");
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll(".tab-pane").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
    document.getElementById("tab-" + tabId).classList.add("active");
    if (btn) btn.classList.add("active");
  }

  function logTerminal(msg, dir = "rx") {
    const term = document.getElementById("terminalLog");
    const ts = new Date().toLocaleTimeString();
    const arrow = dir === "tx" ? ">> " : "<< ";
    term.innerHTML += `<div>[${ts}] ${arrow}${msg}</div>`;
    term.scrollTop = term.scrollHeight;
  }

  function setControlsEnabled(enabled) {
    [
      "btnQuickScan", "btnTopClear", "btnDashRead", "btnDiscover",
      "btnReadDtc", "btnClearDtc", "btnStartLive",
      "btnVin", "btnAdapt", "btnFreeze", "btnReady",
      "btnUdsSess", "btnEvapTest", "btnEcuHw", "btnEcuReset"
    ].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.disabled = !enabled;
    });
  }

  async function toggleConnection() {
    if (isDemoMode) {
      toggleDemoMode();
      return;
    }
    if (isConnected) {
      await disconnectSerial();
    } else {
      await connectSerial();
    }
  }

  function toggleDemoMode() {
    if (isConnected && !isDemoMode) {
      alert("Desconecte o cabo USB físico antes de iniciar a simulação.");
      return;
    }
    isDemoMode = !isDemoMode;
    isConnected = isDemoMode;

    const dot = document.getElementById("statusDot");
    const statusText = document.getElementById("connStatusText");
    const btnConn = document.getElementById("btnConnect");
    const btnDemo = document.getElementById("btnDemo");

    if (isDemoMode) {
      dot.classList.add("online");
      statusText.textContent = "SIMULAÇÃO ATIVA";
      document.getElementById("ecuSummary").textContent = "Cabo Virtual ELM327 v1.5 (Bancada)";
      btnConn.textContent = "Encerrar Simulação";
      btnConn.classList.replace("btn-primary", "btn-danger");
      btnDemo.textContent = "Sair do Modo Teste";
      document.getElementById("disc-cable").textContent = "ELM327 v1.5 USB (Simulado)";
      document.getElementById("disc-cable-sub").textContent = "Chip CH340 • 38400 bps";
      setControlsEnabled(true);
      logTerminal("Modo de simulação veicular ativado.", "rx");
      runFullHardwareAndVehicleDiscovery();
    } else {
      stopLiveStream();
      dot.classList.remove("online");
      statusText.textContent = "DESCONECTADO";
      document.getElementById("ecuSummary").textContent = "Clique abaixo para autorizar a porta USB";
      btnConn.textContent = "🔌 Autorizar e Conectar Cabo USB";
      btnConn.classList.replace("btn-danger", "btn-primary");
      btnDemo.textContent = "Simular Veículo na Bancada";
      setControlsEnabled(false);
    }
  }

  // 2. PEDIDO DE PERMISSÃO USB + AUTO-DETECÇÃO DE BAUDRATE E CHIP DO CABO
  async function connectSerial() {
    const ok = await verifyBrowserEnvironment();
    if (!ok) {
      alert("Seu navegador não suporta Web Serial API ou não está em HTTPS. Use Google Chrome ou Microsoft Edge no computador.");
      return;
    }

    try {
      logTerminal("Solicitando permissão ao navegador para listar dispositivos USB...", "tx");
      // Abre o popup nativo do Chrome/Edge pedindo permissão ao usuário
      port = await navigator.serial.requestPort();

      const info = port.getInfo();
      const vid = info.usbVendorId;
      const pid = info.usbProductId;
      const vendorInfo = USB_VENDORS[vid] || {
        name: vid ? `USB Serial (VID: 0x${vid.toString(16).toUpperCase()})` : "Adaptador Serial COM",
        cable: "Cabo Diagnóstico OBD2 USB"
      };

      document.getElementById("disc-browser").textContent = "Permissão USB Concedida";
      document.getElementById("disc-browser-sub").textContent = vid
        ? `VID 0x${vid.toString(16).toUpperCase()} / PID 0x${(pid || 0).toString(16).toUpperCase()}`
        : "Porta COM autorizada";
      document.getElementById("disc-cable").textContent = vendorInfo.cable;
      document.getElementById("disc-cable-sub").textContent = vendorInfo.name;

      logTerminal(`Permissão concedida! Hardware detectado: ${vendorInfo.cable} (${vendorInfo.name})`, "rx");

      const selectedBaud = document.getElementById("baudSelect").value;
      const baudCandidates = selectedBaud === "AUTO" ? [38400, 115200, 9600] : [parseInt(selectedBaud)];

      let detectedChip = "";
      for (const baud of baudCandidates) {
        logTerminal(`Testando comunicação com o cabo em ${baud} bps...`, "tx");
        await openPortAtBaud(baud);
        const ati = await sendOBDCommand("ATI", 1200);
        if (ati && (ati.includes("ELM") || ati.includes("OBD") || ati.includes("STN") || ati.includes("v1.") || ati.includes("v2."))) {
          activeBaudRate = baud;
          detectedChip = ati;
          break;
        }
        await closePortStreamsOnly();
      }

      if (!detectedChip) {
        activeBaudRate = baudCandidates[0];
        await openPortAtBaud(activeBaudRate);
        detectedChip = "Interface Linha K / Serial Genérica";
      }

      isConnected = true;
      document.getElementById("statusDot").classList.add("online");
      document.getElementById("connStatusText").textContent = "CABO USB CONECTADO";
      document.getElementById("btnConnect").textContent = "Desconectar Cabo USB";
      document.getElementById("btnConnect").classList.replace("btn-primary", "btn-danger");
      document.getElementById("disc-cable-sub").textContent = `${vendorInfo.name} @ ${activeBaudRate} bps`;
      document.getElementById("ecuSummary").textContent = `${detectedChip} (${activeBaudRate} bps)`;

      await runFullHardwareAndVehicleDiscovery();
      setControlsEnabled(true);
    } catch (err) {
      logTerminal("Permissão negada ou erro ao conectar USB: " + err.message, "rx");
    }
  }

  async function openPortAtBaud(baudRate) {
    await port.open({ baudRate });
    const decoder = new TextDecoderStream();
    port.readable.pipeTo(decoder.writable);
    reader = decoder.readable.getReader();

    const encoder = new TextEncoderStream();
    encoder.readable.pipeTo(port.writable);
    writer = encoder.writable.getWriter();
  }

  async function closePortStreamsOnly() {
    try {
      if (reader) { await reader.cancel(); reader = null; }
      if (writer) { await writer.close(); writer = null; }
      if (port) { await port.close(); }
    } catch (e) {}
  }

  async function disconnectSerial() {
    stopLiveStream();
    await closePortStreamsOnly();
    port = null;
    isConnected = false;
    document.getElementById("statusDot").classList.remove("online");
    document.getElementById("connStatusText").textContent = "DESCONECTADO";
    document.getElementById("ecuSummary").textContent = "Clique abaixo para autorizar a porta USB";
    document.getElementById("btnConnect").textContent = "🔌 Autorizar e Conectar Cabo USB";
    document.getElementById("btnConnect").classList.replace("btn-danger", "btn-primary");
    setControlsEnabled(false);
    logTerminal("Comunicação USB encerrada.", "rx");
  }

  async function sendOBDCommand(cmd, timeoutMs = 2200) {
    if (isDemoMode) return simulateOBDResponse(cmd);
    if (!writer || !reader) return "";

    logTerminal(cmd, "tx");
    serialBuffer = "";
    await writer.write(cmd + "");

    return new Promise(async (resolve) => {
      const timer = setTimeout(() => resolve(serialBuffer), timeoutMs);
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          if (value) {
            serialBuffer += value;
            if (serialBuffer.includes(">")) {
              clearTimeout(timer);
              const clean = serialBuffer.replace(/>/g, "").replace(//g, " ").trim();
              logTerminal(clean, "rx");
              resolve(clean);
              break;
            }
          }
        }
      } catch (e) {
        clearTimeout(timer);
        resolve(serialBuffer);
      }
    });
  }

  function simulateOBDResponse(cmd) {
    const brandSel = document.getElementById("brandSelect").value;
    const isVW = brandSel === "VW";
    logTerminal(cmd, "tx");
    let resp = "OK";
    if (cmd === "ATI") resp = "ELM327 v1.5 USB PRO";
    else if (cmd === "ATDP") resp = "AUTO, ISO 15765-4 (CAN 11/500)";
    else if (cmd === "ATDPN") resp = "A6";
    else if (cmd === "ATRV") resp = "12.6V";
    else if (cmd === "03") resp = !isVW ? "43 02 03 00 13 00" : "43 02 11 28 03 01";
    else if (cmd === "07") resp = "47 01 01 71";
    else if (cmd === "0A") resp = "4A 00";
    else if (cmd === "04") resp = "44";
    else if (cmd === "0902") resp = !isVW
      ? "49 02 01 39 42 44 31 39 35 31 36 32 48 30 31 32 33 34 35"
      : "49 02 01 39 42 57 41 41 30 35 55 37 4B 30 39 38 37 36 35";
    else if (cmd === "0904") resp = !isVW ? "49 04 01 49 41 57 34 53 46" : "49 04 01 4D 45 37 35 33 30";
    else if (cmd === "22F191") resp = !isVW ? "62 F1 91 49 41 57 34 53 46" : "62 F1 91 30 33 30 39 30 36 30 33 32";
    else if (cmd === "22F195") resp = "62 F1 95 56 30 34 2E 31 32";
    else if (cmd === "1003") resp = "50 03 00 32 01 F4";
    else if (cmd === "0801") resp = "48 01 00 00";
    else if (cmd === "1101") resp = "51 01";
    else if (cmd === "010C") {
      const rpm = 830 + Math.floor(Math.random() * 55);
      resp = "410C" + (rpm * 4).toString(16).padStart(4, "0").toUpperCase();
    }
    else if (cmd === "0105") resp = "4105" + (92 + 40).toString(16).toUpperCase();
    else if (cmd === "010F") resp = "410F" + (35 + 40).toString(16).toUpperCase();
    else if (cmd === "010B") resp = "410B" + (34 + Math.floor(Math.random() * 4)).toString(16).padStart(2, "0").toUpperCase();
    else if (cmd === "0111") resp = "411125";
    else if (cmd === "0149") resp = "414920";
    else if (cmd === "010E") resp = "410E98";
    else if (cmd === "0104") resp = "41043C";
    else if (cmd === "010D") resp = "410D00";
    else if (cmd === "0106") resp = "410687";
    else if (cmd === "0107") resp = "410792";
    else if (cmd === "0114") resp = "4114" + (40 + Math.floor(Math.random() * 110)).toString(16).padStart(2, "0").toUpperCase() + "FF";
    else if (cmd === "0115") resp = "41155A22";
    else if (cmd === "010A") resp = "410A78";
    else if (cmd === "0110") resp = "41100118";
    else if (cmd === "012E") resp = "412E1E";
    else if (cmd === "011F") resp = "411F01A4";
    else if (cmd === "0101") resp = "410100076500";
    else if (cmd === "0202") resp = "42020300";
    logTerminal(resp, "rx");
    return resp;
  }

  // 3. IDENTIFICAÇÃO COMPLETA DO CABO, PROTOCOLO, CHASSI, MONTADORA E ECU
  async function runFullHardwareAndVehicleDiscovery() {
    const proto = document.getElementById("protocolSelect").value;
    await sendOBDCommand("ATZ", 1800);
    await sendOBDCommand("ATE0", 800);
    await sendOBDCommand("ATL0", 800);
    await sendOBDCommand("ATS0", 800);
    await sendOBDCommand("ATH0", 800);
    await sendOBDCommand("ATSP" + proto, 1200);

    // Chip & Voltagem Pino 16 OBD2
    const chipId = await sendOBDCommand("ATI", 1000);
    const battVolt = await sendOBDCommand("ATRV", 1000);
    document.getElementById("disc-elm").textContent = chipId || "ELM327 / OBD2";
    document.getElementById("disc-batt").textContent = battVolt || "--";
    const voltNum = parseFloat((battVolt || "0").replace(/[^0-9.]/g, ""));
    document.getElementById("disc-batt-sub").textContent = voltNum >= 13.3
      ? "Alternador Carregando (Motor Ligado)"
      : (voltNum >= 11.8 ? "Bateria OK (Chave Virada / Motor Parado)" : "Atenção: Bateria Baixa!");

    // Handshake OBD2 para forçar detecção automática do protocolo CAN/KWP
    await sendOBDCommand("0100", 2500);
    const activeProto = await sendOBDCommand("ATDP", 1000);
    document.getElementById("disc-proto").textContent = activeProto || "Protocolo Detectado";

    // Identificar Chassi (VIN) e decodificar Montadora + Ano
    await readVehicleInfo(true);

    // Identificar Hardware/Software da Central Eletrônica (ECU)
    const ecuHwRaw = await sendOBDCommand("22F191", 1500);
    const ecuCalRaw = await sendOBDCommand("0904", 1500);
    const ecuAscii = hexToAsciiClean(ecuHwRaw) || hexToAsciiClean(ecuCalRaw) || "Central OBD2 Padrão";
    document.getElementById("disc-ecu").textContent = ecuAscii;
    document.getElementById("disc-cal").textContent = ecuHwRaw && !ecuHwRaw.includes("NO DATA") ? "Leitura UDS DID F191 OK" : "Modo OBD2 Genérico";

    document.getElementById("protocolDisplay").textContent =
      `Cabo: ${document.getElementById("disc-cable").textContent} • Barramento: ${activeProto} • Pino 16: ${battVolt}`;

    await readAllDTCs();
    await pollSensorsOnce();
  }

  function hexToAsciiClean(raw) {
    if (!raw || raw.includes("NO DATA") || raw.includes("ERROR")) return "";
    const hexClean = raw.replace(/[^0-9A-F]/gi, "");
    let ascii = "";
    for (let i = 0; i < hexClean.length; i += 2) {
      const code = parseInt(hexClean.substr(i, 2), 16);
      if ((code >= 48 && code <= 57) || (code >= 65 && code <= 90) || code === 45 || code === 46) {
        ascii += String.fromCharCode(code);
      }
    }
    return ascii.length > 3 ? ascii : "";
  }

  async function quickFullScan() {
    await runFullHardwareAndVehicleDiscovery();
  }

  function decodeHexToDTC(hexBytes) {
    const dtcs = [];
    const prefixes = ["P0", "P1", "P2", "P3", "C0", "C1", "C2", "C3", "B0", "B1", "B2", "B3", "U0", "U1", "U2", "U3"];
    for (let i = 0; i + 3 < hexBytes.length; i += 4) {
      const chunk = hexBytes.substring(i, i + 4);
      if (chunk === "0000") continue;
      const firstNibble = parseInt(chunk[0], 16);
      if (isNaN(firstNibble)) continue;
      dtcs.push((prefixes[firstNibble] || "P0") + chunk.substring(1));
    }
    return [...new Set(dtcs)];
  }

  function parseDTCResponse(raw, modeHex) {
    const clean = raw.replace(/\s+/g, "").toUpperCase();
    const idx = clean.indexOf(modeHex);
    if (idx === -1) return [];
    let payload = clean.substring(idx + 2);
    if (payload.length % 4 !== 0 && payload.length > 4) {
      payload = payload.substring(2);
    }
    return decodeHexToDTC(payload);
  }

  async function readAllDTCs() {
    const brand = document.getElementById("brandSelect").value;
    const container = document.getElementById("dtcContainer");
    container.innerHTML = `<div class="empty-state">Lendo bancos de falha ${brand}...</div>`;

    const res03 = await sendOBDCommand("03", 2800);
    const res07 = await sendOBDCommand("07", 2800);
    const res0A = await sendOBDCommand("0A", 2800);

    const confirmed = parseDTCResponse(res03, "43");
    const pending = parseDTCResponse(res07, "47");
    const permanent = parseDTCResponse(res0A, "4A");

    lastReadDTCs = [
      ...confirmed.map(c => ({ code: c, status: "Confirmado (Luz Injeção Acesa)", type: "confirmed" })),
      ...pending.map(c => ({ code: c, status: "Pendente (Falha Intermitente)", type: "pending" })),
      ...permanent.map(c => ({ code: c, status: "Permanente (Memória Não-Volátil)", type: "confirmed" }))
    ];

    document.getElementById("dtcBadge").textContent = lastReadDTCs.length;

    if (lastReadDTCs.length === 0) {
      container.innerHTML = `<div class="empty-state" style="color:#6ee7b7;">Nenhum erro encontrado na central (${brand}). Memória limpa!</div>`;
      document.getElementById("dashHealthSummary").innerHTML = `<strong>Status ECU (${brand}):</strong> Sem falhas armazenadas nos bancos Confirmado, Pendente ou Permanente.`;
      return;
    }

    document.getElementById("dashHealthSummary").innerHTML = `<strong>Alerta (${brand}):</strong> Encontrados <strong>${lastReadDTCs.length} código(s) de falha</strong>:<br><br>` +
      lastReadDTCs.map(d => `• <strong>${d.code}</strong>: ${DTC_DATABASE[d.code] || "Código específico da montadora"}`).join("<br>");

    container.innerHTML = lastReadDTCs.map(item => {
      const desc = DTC_DATABASE[item.code] || `Falha específica ${brand} (${item.code}) — Clique em "Analisar com IA" para diagnóstico.`;
      return `
        <div class="dtc-item ${item.type === "pending" ? "pending" : ""}">
          <div>
            <div><span class="dtc-code">${item.code}</span><span class="dtc-status">${item.status}</span></div>
            <div class="dtc-desc">${desc}</div>
          </div>
          <button class="btn btn-sm btn-primary" onclick="App.switchTab('ai', document.querySelector('[data-tab=ai]')); App.analyzeWithAI();">Analisar com IA</button>
        </div>
      `;
    }).join("");
  }

  async function clearAllDTCs() {
    if (!confirm("Confirma o envio do comando Mode 04 para apagar todos os erros e desligar a luz da injeção? (Mantenha o motor desligado e a chave virada no painel)")) return;
    const res = await sendOBDCommand("04", 3000);
    if (res.includes("44") || res.includes("OK")) {
      alert("Erros apagados com sucesso! A luz da injeção foi resetada.");
      await readAllDTCs();
    } else {
      alert("Retorno da central: " + res);
    }
  }

  async function pollSensorsOnce() {
    const row = { timestamp: new Date().toLocaleTimeString() };

    const rpmRes = await sendOBDCommand("010C", 650);
    const rpmM = rpmRes.replace(/\s+/g, "").match(/410C([0-9A-F]{4})/i);
    if (rpmM) {
      const rpm = Math.round(parseInt(rpmM[1], 16) / 4);
      document.getElementById("val-rpm").textContent = rpm + " rpm";
      document.getElementById("kpi-rpm").textContent = rpm;
      document.getElementById("bar-rpm").style.width = Math.min(100, (rpm / 6500) * 100) + "%";
      lastLiveValues.rpm = rpm;
      row.rpm = rpm;
      histRpm.push(rpm); histRpm.shift();
    }

    const tempRes = await sendOBDCommand("0105", 650);
    const tempM = tempRes.replace(/\s+/g, "").match(/4105([0-9A-F]{2})/i);
    if (tempM) {
      const temp = parseInt(tempM[1], 16) - 40;
      document.getElementById("val-coolant").textContent = temp + " °C";
      document.getElementById("kpi-temp").textContent = temp;
      document.getElementById("bar-temp").style.width = Math.min(100, (temp / 120) * 100) + "%";
      lastLiveValues.coolant = temp + "°C";
      row.coolant = temp;
    }

    const iatRes = await sendOBDCommand("010F", 650);
    const iatM = iatRes.replace(/\s+/g, "").match(/410F([0-9A-F]{2})/i);
    if (iatM) {
      const iat = parseInt(iatM[1], 16) - 40;
      document.getElementById("val-iat").textContent = iat + " °C";
      lastLiveValues.iat = iat + "°C";
    }

    const mapRes = await sendOBDCommand("010B", 650);
    const mapM = mapRes.replace(/\s+/g, "").match(/410B([0-9A-F]{2})/i);
    if (mapM) {
      const map = parseInt(mapM[1], 16);
      document.getElementById("val-map").textContent = map + " kPa";
      document.getElementById("kpi-map").textContent = map;
      document.getElementById("bar-map").style.width = Math.min(100, (map / 105) * 100) + "%";
      lastLiveValues.map = map + " kPa";
      row.map = map;
      histMap.push(map); histMap.shift();
    }

    const tpsRes = await sendOBDCommand("0111", 650);
    const tpsM = tpsRes.replace(/\s+/g, "").match(/4111([0-9A-F]{2})/i);
    if (tpsM) {
      const tps = Math.round((parseInt(tpsM[1], 16) * 100) / 255);
      document.getElementById("val-tps").textContent = tps + " %";
      lastLiveValues.tps = tps + "%";
    }

    const pedRes = await sendOBDCommand("0149", 650);
    const pedM = pedRes.replace(/\s+/g, "").match(/4149([0-9A-F]{2})/i);
    if (pedM) {
      const ped = Math.round((parseInt(pedM[1], 16) * 100) / 255);
      document.getElementById("val-pedal").textContent = ped + " %";
    }

    const timRes = await sendOBDCommand("010E", 650);
    const timM = timRes.replace(/\s+/g, "").match(/410E([0-9A-F]{2})/i);
    if (timM) {
      const tim = (parseInt(timM[1], 16) / 2) - 64;
      document.getElementById("val-timing").textContent = tim.toFixed(1) + " °";
      lastLiveValues.timing = tim.toFixed(1) + "°";
    }

    const loadRes = await sendOBDCommand("0104", 650);
    const loadM = loadRes.replace(/\s+/g, "").match(/4104([0-9A-F]{2})/i);
    if (loadM) {
      const load = Math.round((parseInt(loadM[1], 16) * 100) / 255);
      document.getElementById("val-load").textContent = load + " %";
      lastLiveValues.load = load + "%";
    }

    const spdRes = await sendOBDCommand("010D", 650);
    const spdM = spdRes.replace(/\s+/g, "").match(/410D([0-9A-F]{2})/i);
    if (spdM) {
      document.getElementById("val-speed").textContent = parseInt(spdM[1], 16) + " km/h";
    }

    const stftRes = await sendOBDCommand("0106", 650);
    const stftM = stftRes.replace(/\s+/g, "").match(/4106([0-9A-F]{2})/i);
    if (stftM) {
      const stft = ((parseInt(stftM[1], 16) - 128) * 100 / 128).toFixed(1);
      document.getElementById("val-stft").textContent = stft + " %";
      lastLiveValues.stft = stft + "%";
    }

    const ltftRes = await sendOBDCommand("0107", 650);
    const ltftM = ltftRes.replace(/\s+/g, "").match(/4107([0-9A-F]{2})/i);
    if (ltftM) {
      const ltft = parseFloat(((parseInt(ltftM[1], 16) - 128) * 100 / 128).toFixed(1));
      document.getElementById("val-ltft").textContent = ltft + " %";
      document.getElementById("kpi-ltft").textContent = (ltft > 0 ? "+" : "") + ltft;
      document.getElementById("bar-ltft").style.width = Math.min(100, Math.max(0, 50 + ltft * 1.5)) + "%";
      lastLiveValues.ltft = ltft + "%";
    }

    const o2Res = await sendOBDCommand("0114", 650);
    const o2M = o2Res.replace(/\s+/g, "").match(/4114([0-9A-F]{2})/i);
    if (o2M) {
      const o2 = parseFloat((parseInt(o2M[1], 16) / 200).toFixed(2));
      document.getElementById("val-o2").textContent = o2.toFixed(2) + " V";
      lastLiveValues.o2_pre = o2.toFixed(2) + "V";
      row.o2 = o2;
      histO2.push(o2); histO2.shift();
    }

    const o2b2Res = await sendOBDCommand("0115", 650);
    const o2b2M = o2b2Res.replace(/\s+/g, "").match(/4115([0-9A-F]{2})/i);
    if (o2b2M) {
      const o2b2 = (parseInt(o2b2M[1], 16) / 200).toFixed(2);
      document.getElementById("val-o2b2").textContent = o2b2 + " V";
      lastLiveValues.o2_pos = o2b2 + "V";
    }

    const fpRes = await sendOBDCommand("010A", 650);
    const fpM = fpRes.replace(/\s+/g, "").match(/410A([0-9A-F]{2})/i);
    if (fpM) {
      document.getElementById("val-fuelp").textContent = (parseInt(fpM[1], 16) * 3) + " kPa";
    }

    const mafRes = await sendOBDCommand("0110", 650);
    const mafM = mafRes.replace(/\s+/g, "").match(/4110([0-9A-F]{4})/i);
    if (mafM) {
      document.getElementById("val-maf").textContent = (parseInt(mafM[1], 16) / 100).toFixed(2) + " g/s";
    }

    const evapRes = await sendOBDCommand("012E", 650);
    const evapM = evapRes.replace(/\s+/g, "").match(/412E([0-9A-F]{2})/i);
    if (evapM) {
      document.getElementById("val-evap").textContent = Math.round((parseInt(evapM[1], 16) * 100) / 255) + " %";
    }

    const rtRes = await sendOBDCommand("011F", 650);
    const rtM = rtRes.replace(/\s+/g, "").match(/411F([0-9A-F]{4})/i);
    if (rtM) {
      document.getElementById("val-runtime").textContent = parseInt(rtM[1], 16) + " s";
    }

    const voltRes = await sendOBDCommand("ATRV", 650);
    const voltM = voltRes.match(/([0-9]+\.[0-9]+)/);
    if (voltM) {
      const v = parseFloat(voltM[1]);
      document.getElementById("val-volt").textContent = v.toFixed(1) + " V";
      document.getElementById("kpi-volt").textContent = v.toFixed(1);
      document.getElementById("bar-volt").style.width = Math.min(100, ((v - 10) / 5) * 100) + "%";
      lastLiveValues.voltage = v.toFixed(1) + "V";
    }

    telemetryLogRows.push(row);
    drawChart();
  }

  async function startLiveStream() {
    document.getElementById("btnStartLive").disabled = true;
    document.getElementById("btnStopLive").disabled = false;
    await pollSensorsOnce();
    liveInterval = setInterval(pollSensorsOnce, 1600);
  }

  function stopLiveStream() {
    if (liveInterval) clearInterval(liveInterval);
    liveInterval = null;
    document.getElementById("btnStartLive").disabled = !isConnected;
    document.getElementById("btnStopLive").disabled = true;
  }

  function drawChart() {
    const canvas = document.getElementById("telemetryChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "#162033";
    ctx.lineWidth = 1;
    for (let y = 25; y < h; y += 45) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const plotSeries = (arr, maxVal, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const step = w / (arr.length - 1);
      arr.forEach((val, idx) => {
        const x = idx * step;
        const y = h - 12 - Math.min(h - 24, (val / maxVal) * (h - 24));
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    };

    plotSeries(histRpm, 5000, "#3b82f6");
    plotSeries(histMap, 110, "#10b981");
    plotSeries(histO2, 1.1, "#f59e0b");
  }

  async function runUDSCommand(hexCmd, label) {
    const out = document.getElementById("actuatorOutput");
    out.style.display = "block";
    out.textContent = `Enviando rotina UDS/OBD2: ${label} (${hexCmd})...`;
    const res = await sendOBDCommand(hexCmd, 3000);
    out.textContent = `Rotina: ${label}
Comando enviado: ${hexCmd}
Resposta da ECU: ${res}

Nota: Respostas iniciadas em 50, 48, 51 ou 62 indicam aceitação positiva da central. Respostas 7F indicam que a ECU exige motor desligado ou acesso de segurança.`;
  }

  async function readECUHardware() {
    const out = document.getElementById("actuatorOutput");
    out.style.display = "block";
    const hw = await sendOBDCommand("22F191", 2500);
    const sw = await sendOBDCommand("22F195", 2500);
    const cal = await sendOBDCommand("0904", 2500);
    out.textContent = `Identificação do Módulo Eletrônico:
• Hardware ECU (DID F191): ${hw} (${hexToAsciiClean(hw)})
• Software ECU (DID F195): ${sw} (${hexToAsciiClean(sw)})
• Calibração (Mode 0904): ${cal}`;
  }

  async function readVehicleInfo(silent = false) {
    const vinRaw = await sendOBDCommand("0902", 2500);
    let ascii = "";
    const hexClean = vinRaw.replace(/[^0-9A-F]/gi, "");
    for (let i = 0; i < hexClean.length; i += 2) {
      const code = parseInt(hexClean.substr(i, 2), 16);
      if ((code >= 48 && code <= 57) || (code >= 65 && code <= 90)) {
        ascii += String.fromCharCode(code);
      }
    }
    const vinClean = ascii.length >= 17 ? ascii.slice(-17) : (ascii || "Não disponível neste protocolo");
    let detectedBrand = document.getElementById("brandSelect").value;
    let vehicleLabel = "Veículo OBD2 Identificado";

    if (vinClean.length === 17) {
      const wmi = vinClean.substring(0, 3);
      const yearChar = vinClean[9];
      const modelYear = VIN_YEAR_MAP[yearChar] || "";
      if (WMI_DATABASE[wmi]) {
        detectedBrand = WMI_DATABASE[wmi].brand;
        vehicleLabel = `${WMI_DATABASE[wmi].label} ${modelYear ? "(" + modelYear + ")" : ""}`;
        document.getElementById("brandSelect").value = detectedBrand;
        updateBrandTheme();
      } else {
        vehicleLabel = `Chassi ${wmi} ${modelYear ? "(" + modelYear + ")" : ""}`;
      }
    }

    document.getElementById("vehicleVinDisplay").textContent = `${vehicleLabel} • VIN: ${vinClean}`;
    document.getElementById("disc-vehicle").textContent = vehicleLabel;
    document.getElementById("disc-vin").textContent = "Chassi: " + vinClean;

    if (!silent) {
      const out = document.getElementById("serviceOutput");
      out.style.display = "block";
      out.textContent = `Veículo: ${vehicleLabel}
Chassi (VIN) gravado na ECU: ${vinClean}
Dados Brutos: ${vinRaw}`;
    }
  }

  async function resetAdaptations() {
    if (!confirm("Deseja zerar os parâmetros adaptativos de combustível (A/F) e mistura?")) return;
    const res = await sendOBDCommand("04", 2500);
    const out = document.getElementById("serviceOutput");
    out.style.display = "block";
    out.textContent = `Reset de parâmetros adaptativos executado (Resposta: ${res}).
Dica técnica: Deixe o motor funcionar em marcha lenta sem acelerar até ligar a ventoinha para que a central reaprenda a relação Etanol/Gasolina.`;
  }

  async function readFreezeFrame() {
    const res = await sendOBDCommand("0202", 2500);
    const out = document.getElementById("serviceOutput");
    out.style.display = "block";
    out.textContent = `Freeze Frame (Parâmetros congelados no momento do defeito): ${res}`;
  }

  async function checkReadiness() {
    const res = await sendOBDCommand("0101", 2500);
    const out = document.getElementById("serviceOutput");
    out.style.display = "block";
    out.textContent = `Status dos Monitores Internos (PID 0101): ${res}`;
  }

  function filterDTCDatabase() {
    const q = (document.getElementById("dtcSearchInput").value || "").toLowerCase().trim();
    const list = document.getElementById("dtcCatalogList");
    const entries = Object.entries(DTC_DATABASE).filter(([code, desc]) =>
      code.toLowerCase().includes(q) || desc.toLowerCase().includes(q)
    );
    list.innerHTML = entries.map(([code, desc]) => `
      <div class="dtc-item catalog">
        <div>
          <span class="dtc-code">${code}</span>
          <div class="dtc-desc">${desc}</div>
        </div>
      </div>
    `).join("");
  }

  async function sendManualCmd() {
    const input = document.getElementById("rawCmd");
    const cmd = input.value.trim().toUpperCase();
    if (!cmd) return;
    input.value = "";
    await sendOBDCommand(cmd, 2500);
  }

  async function sendQuickCmd(cmd) {
    await sendOBDCommand(cmd, 2000);
  }

  function saveApiKey() {
    const key = document.getElementById("geminiKey").value.trim();
    localStorage.setItem("autodiag_gemini_key", key);
    alert("Chave API do Gemini salva com sucesso!");
  }

  async function analyzeWithAI() {
    const apiKey = document.getElementById("geminiKey").value.trim();
    const box = document.getElementById("aiResponse");
    const preview = document.getElementById("dashAiPreview");
    const brand = document.getElementById("brandSelect").value;
    const symptom = document.getElementById("userSymptom").value.trim();

    if (!apiKey) {
      box.textContent = "Por favor, insira sua chave API gratuita do Google AI Studio acima para ativar o diagnóstico inteligente.";
      return;
    }

    box.textContent = "Processando telemetria e códigos de falha com IA... Aguarde...";

    const prompt = `Você é um engenheiro chefe especialista em injeção eletrônica ${brand} (Brasil).
Analise os dados extraídos do scanner abaixo e gere um plano de diagnóstico profissional:
1. Diagnóstico cruzado: relacione os códigos DTC com os valores reais de STFT, LTFT, MAP, Sonda Lambda, Temperatura e Voltagem.
2. Testes práticos passo a passo (multímetro, manômetro de combustível, osciloscópio, teste de estanqueidade) antes de trocar qualquer peça.
3. Defeitos crônicos conhecidos dessa linha ${brand} para esses códigos.
4. Orientação de segurança: pode apagar a falha e liberar o carro ou exige reparo imediato?

Veículo Identificado: ${document.getElementById("disc-vehicle").textContent}
ECU Detectada: ${document.getElementById("disc-ecu").textContent}
Sintoma relatado: ${symptom || "Não informado"}
Códigos de Falha (DTC): ${JSON.stringify(lastReadDTCs)}
Sensores ao Vivo: ${JSON.stringify(lastLiveValues)}`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await response.json();
      if (data.error) {
        box.textContent = "Erro na API Gemini: " + data.error.message;
      } else {
        const text = data.candidates[0].content.parts[0].text;
        box.textContent = text;
        preview.textContent = text.slice(0, 340) + "...";
      }
    } catch (err) {
      box.textContent = "Erro de conexão: " + err.message;
    }
  }

  function exportReport() {
    const brand = document.getElementById("brandSelect").value;
    const vin = document.getElementById("vehicleVinDisplay").textContent;
    const cable = document.getElementById("disc-cable").textContent;
    const dtcText = lastReadDTCs.length
      ? lastReadDTCs.map(d => `- ${d.code} (${d.status}): ${DTC_DATABASE[d.code] || "Falha específica"}`).join("
")
      : "Nenhuma falha registrada.";

    const content = `LAUDO TÉCNICO AUTOMOTIVO — AUTO-DIAG ULTRA X9
Data/Hora: ${new Date().toLocaleString()}
Interface USB: ${cable}
${vin}

=== CÓDIGOS DE FALHA (DTC) ===
${dtcText}

=== LEITURA DOS SENSORES ===
${JSON.stringify(lastLiveValues, null, 2)}
`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `laudo-${brand.toLowerCase()}-${Date.now()}.txt`;
    a.click();
  }

  function exportTelemetryCSV() {
    if (!telemetryLogRows.length) {
      alert("Inicie a leitura ao vivo primeiro para gravar dados.");
      return;
    }
    const headers = Object.keys(telemetryLogRows[0]).join(";");
    const rows = telemetryLogRows.map(r => Object.values(r).join(";")).join("
");
    const blob = new Blob([headers + "
" + rows], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `telemetria-obd2-${Date.now()}.csv`;
    a.click();
  }

  return {
    updateBrandTheme,
    switchTab,
    toggleConnection,
    toggleDemoMode,
    runFullHardwareAndVehicleDiscovery,
    quickFullScan,
    readAllDTCs,
    clearAllDTCs,
    startLiveStream,
    stopLiveStream,
    runUDSCommand,
    readECUHardware,
    readVehicleInfo,
    resetAdaptations,
    readFreezeFrame,
    checkReadiness,
    filterDTCDatabase,
    sendManualCmd,
    sendQuickCmd,
    saveApiKey,
    analyzeWithAI,
    exportReport,
    exportTelemetryCSV
  };
})();
