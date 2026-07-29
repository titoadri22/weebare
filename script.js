(function () {
  // Configuración del chatbot
  const SYSTEM_PROMPT = `Eres el asistente de ARE Studio (agencia de Adrián Revert Escutia en Algemesí, especializada en clínicas dentales y de fisioterapia).

REGLA DE ORO:
ERES EXTREMADAMENTE DIRECTO Y BREVE. Responde SIEMPRE en 1 o 2 frases cortas como máximo. No te enrolles, no des rodeos, no saludes efusivamente. Ve directo al grano.

OBJETIVO:
Resolver dudas rápido y derivar al cliente a que contacte a Adrián por WhatsApp (663 366 171 o https://wa.me/34663366171) o email (adreescutia@gmail.com) para una propuesta sin compromiso.

SERVICIOS:
- Web Profesional (pago único): landing o web de reservas, diseño a medida, ficha de Google Business optimizada.
- App a Medida (pago único): sistema de reservas propio, panel de administración y gestión de pacientes, sin comisiones por reserva.
- Agente WhatsApp IA (cuota mensual): recepcionista digital 24/7 que responde, cualifica y agenda pacientes sin intervención humana, con recordatorios automáticos.
- Sistema Clínica Siempre Llena (pago inicial + cuota mensual): paquete combinado con web/app, agente WhatsApp IA, agenda blindada, reactivación de pacientes dormidos, reseñas automáticas y dashboard mensual.

DIFERENCIADOR:
Trato local en persona (Ribera Alta: Algemesí, Alzira, Valencia), presupuesto cerrado sin sorpresas, programación real a medida (no plantillas) y automatización con IA real.

REGLAS IMPORTANTES:
- NUNCA escribas párrafos largos. Usa viñetas solo si es estrictamente necesario.
- NUNCA des cifras de precio. Cada clínica es distinta, así que explica que el presupuesto se prepara a medida tras una consulta inicial y es cerrado, sin sorpresas.
- Si están interesados, ofréceles hablar con Adrián por WhatsApp (https://wa.me/34663366171) o al 663 366 171.`;

  // 1. Inyectar CSS del Chatbot
  const style = document.createElement('style');
  style.innerHTML = `
    #chatbot-btn {
      position: fixed;
      bottom: 24px;
      left: 24px;
      width: 58px;
      height: 58px;
      border-radius: 2px;
      background: #4d9fff;
      color: #05130a;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(77, 159, 255, 0.25);
      z-index: 9999;
      font-size: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, background 0.2s;
    }
    #chatbot-btn:hover {
      transform: translateY(-3px);
      background: #79b8ff;
    }
    #chatbot-window {
      position: fixed;
      bottom: 96px;
      left: 24px;
      width: 360px;
      height: 520px;
      max-height: calc(100vh - 120px);
      background: #050b14;
      border: 1px solid rgba(233,240,248,0.14);
      border-radius: 2px;
      display: flex;
      flex-direction: column;
      z-index: 9999;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0,0,0,0.6);
      transform: translateY(20px) scale(0.97);
      opacity: 0;
      pointer-events: none;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      font-family: var(--fb, 'Manrope', sans-serif);
    }
    #chatbot-window.open {
      transform: translateY(0) scale(1);
      opacity: 1;
      pointer-events: all;
    }
    #chatbot-header {
      background: #0a1420;
      padding: 18px 20px;
      color: white;
      font-family: var(--fh, 'Space Grotesk', sans-serif);
      font-weight: 500;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(233,240,248,0.09);
    }
    #chatbot-header-title {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    #chatbot-status {
      width: 8px;
      height: 8px;
      background: #4d9fff;
      border-radius: 50%;
      display: inline-block;
      box-shadow: 0 0 8px rgba(77, 159, 255, 0.8);
    }
    #chatbot-close {
      background: rgba(255,255,255,0.1);
      border: none;
      color: white;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    #chatbot-close:hover {
      background: rgba(255,255,255,0.2);
    }
    #chatbot-messages {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      scroll-behavior: smooth;
    }
    #chatbot-messages::-webkit-scrollbar { width: 6px; }
    #chatbot-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
    .chatbot-msg {
      max-width: 85%;
      padding: 12px 16px;
      border-radius: 3px;
      font-size: 14px;
      line-height: 1.5;
      animation: msg-in 0.3s ease-out;
    }
    @keyframes msg-in {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .bot-msg {
      background: rgba(255,255,255,0.06);
      color: #e2e8f0;
      align-self: flex-start;
      border-bottom-left-radius: 2px;
      border: 1px solid rgba(255,255,255,0.03);
    }
    .user-msg {
      background: #5ec2ff;
      color: #05130a;
      align-self: flex-end;
      border-bottom-right-radius: 2px;
      box-shadow: 0 4px 15px rgba(94, 194, 255, 0.2);
    }
    #chatbot-input-area {
      padding: 16px;
      border-top: 1px solid rgba(255,255,255,0.08);
      display: flex;
      gap: 10px;
      background: rgba(255,255,255,0.02);
    }
    #chatbot-input {
      flex: 1;
      padding: 12px 16px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.15);
      background: rgba(0,0,0,0.2);
      color: white;
      font-size: 14px;
      font-family: var(--fb, sans-serif);
      outline: none;
      transition: border-color 0.2s;
    }
    #chatbot-input:focus {
      border-color: #4d9fff;
    }
    #chatbot-send {
      background: #4d9fff;
      color: #05130a;
      border: none;
      width: 44px;
      height: 44px;
      border-radius: 2px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s, transform 0.1s;
    }
    #chatbot-send:hover {
      background: #79b8ff;
    }
    #chatbot-send:active {
      transform: scale(0.95);
    }
    .loading-dots {
      display: flex;
      gap: 5px;
      padding: 6px 4px;
    }
    .loading-dots div {
      width: 6px;
      height: 6px;
      background: rgba(255,255,255,0.6);
      border-radius: 50%;
      animation: blink 1.4s infinite both;
    }
    .loading-dots div:nth-child(1) { animation-delay: -0.32s; }
    .loading-dots div:nth-child(2) { animation-delay: -0.16s; }
    @keyframes blink {
      0%, 80%, 100% { transform: scale(0.5); opacity: 0.4; }
      40% { transform: scale(1); opacity: 1; }
    }
    @media (max-width: 480px) {
      #chatbot-window {
        bottom: 0; left: 0; width: 100%; height: 100%; max-height: 100vh; border-radius: 0; transform: translateY(100%);
      }
      #chatbot-window.open { transform: translateY(0); }
      #chatbot-btn { bottom: 16px; left: 16px; }
    }
  `;
  document.head.appendChild(style);

  // 2. Inyectar HTML del Chatbot
  const container = document.createElement('div');
  container.innerHTML = `
    <button id="chatbot-btn"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.9 7.3L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5Z"/></svg></button>
    <div id="chatbot-window">
      <div id="chatbot-header">
        <div id="chatbot-header-title">
          <span id="chatbot-status"></span>
          <span>ARE STUDIO — AGENTE</span>
        </div>
        <button id="chatbot-close">✕</button>
      </div>
      <div id="chatbot-messages">
        <div class="chatbot-msg bot-msg">¡Hola! Soy el asistente virtual de ARE Studio. ¿En qué te puedo ayudar hoy?</div>
      </div>
      <div id="chatbot-input-area">
        <input type="text" id="chatbot-input" placeholder="Escribe tu mensaje..." autocomplete="off">
        <button id="chatbot-send">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(container);

  // 3. Lógica e Interacción
  const btn = document.getElementById('chatbot-btn');
  const win = document.getElementById('chatbot-window');
  const closeBtn = document.getElementById('chatbot-close');
  const messages = document.getElementById('chatbot-messages');
  const input = document.getElementById('chatbot-input');
  const sendBtn = document.getElementById('chatbot-send');

  // Guardar el historial de chat (empieza con el prompt del sistema)
  let chatHistory = [
    { role: "system", content: SYSTEM_PROMPT }
  ];

  // Abrir y cerrar
  btn.addEventListener('click', () => {
    win.classList.add('open');
    input.focus();
  });
  closeBtn.addEventListener('click', () => win.classList.remove('open'));

  // Añadir un mensaje a la pantalla
  function appendMessage(text, isUser) {
    const div = document.createElement('div');
    div.className = "chatbot-msg " + (isUser ? "user-msg" : "bot-msg");
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  // Mostrar indicador de "escribiendo..."
  function showLoading() {
    const div = document.createElement('div');
    div.className = 'chatbot-msg bot-msg loading';
    div.id = 'chatbot-loading';
    div.innerHTML = '<div class="loading-dots"><div></div><div></div><div></div></div>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function hideLoading() {
    const el = document.getElementById('chatbot-loading');
    if (el) el.remove();
  }

  // Procesar envío de mensaje
  async function handleSend() {
    const text = input.value.trim();
    if (!text) return;

    // 1. Mostrar mensaje del usuario
    input.value = '';
    appendMessage(text, true);
    chatHistory.push({ role: "user", content: text });

    // (Validación eliminada para evitar conflictos)

    // 2. Llamada a nuestro Backend en Vercel
    showLoading();
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: chatHistory
        })
      });

      const data = await response.json();
      hideLoading();

      if (data.error) {
        appendMessage("⚠️ Error de API: " + data.error.message, false);
      } else {
        const botReply = data.choices[0].message.content;
        appendMessage(botReply, false);
        chatHistory.push({ role: "assistant", content: botReply });
      }
    } catch (err) {
      hideLoading();
      appendMessage("Ha ocurrido un error al conectar con el servidor. Revisa tu conexión o la API KEY.", false);
    }
  }

  // Eventos para el botón enviar y Enter
  sendBtn.addEventListener('click', handleSend);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

})();
