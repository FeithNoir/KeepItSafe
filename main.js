// ==========================================
// CONFIGURACIÓN DE LA HISTORIA (DATA)
// ==========================================

const story = {
    "start": {
        image: "img/characters/tsunade/tsunade-1.png",
        title: "🔴 Just Chatting - Tarde de Chill",
        streamerMessage: "Hola chat, gracias por pasarse. Hoy hace muchísimo calor aquí en el estudio... uff. No sé si debería encender el aire o simplemente ponerme cómoda.",
        options: [
            { text: "Haz una sesión de Yoga 🧘‍♀️", nextScene: "yoga_intro" },
            { text: "Reacciona a videos en la piscina 👙", nextScene: "pool_intro" },
            { text: "Solo habla con nosotros 💕", nextScene: "chatting_close" }
        ]
    },

    // --- RAMA YOGA ---
    "yoga_intro": {
        image: "img/characters/tsunade/tsunade-7.png",
        title: "Estiramientos Matutinos",
        streamerMessage: "Vale, haré un poco de estiramiento. Voy a ajustar la cámara para el tapete... Esperen, estos leggings son nuevos y creo que se transparentan un poco con esta luz.",
        options: [
            { text: "La luz está perfecta (Mentira)", nextScene: "yoga_safe" },
            { text: "Acerca la cámara para 'verificar' 👀", nextScene: "yoga_zoom", type: "qte", difficult: 1.2, time: 4 }
        ]
    },
    "yoga_safe": {
        image: "img/yoga_safe.jpg",
        title: "Sesión Tranquila",
        streamerMessage: "Mejor bajo un poco el brillo. Listo. Vamos a estirar la espalda. Oigan, gracias por esos bits.",
        options: [
            { text: "Volver al escritorio", nextScene: "start" }
        ]
    },
    "yoga_zoom": {
        image: "img/characters/tsunade/tsunade-9.png",
        title: "Focus Cam activada",
        streamerMessage: "¿Así está mejor? Me siento un poco... observada. Uy, esta postura es un poco complicada...",
        options: [
            { text: "Pedir postura 'El Gato' 🐈", nextScene: "yoga_cat", type: "qte", difficult: 1.5, time: 3 },
            { text: "Suficiente Yoga", nextScene: "start" }
        ]
    },
    "yoga_cat": {
        image: "img/yoga_cat.jpg",
        title: "Tensión en el chat",
        streamerMessage: "Vaya, el chat va rapidísimo. ¿Les gusta esta pose? Se siente bien para la espalda baja...",
        options: [
            { text: "Terminar stream (Demasiado calor)", nextScene: "end_hot" },
            { text: "Volver a la silla", nextScene: "start" }
        ]
    },

    // --- RAMA PISCINA ---
    "pool_intro": {
        image: "img/pool_1.jpg",
        title: "Pool Stream 🌊",
        streamerMessage: "Bienvenidos a la piscina inflable en mi sala jaja. El agua está helada. ¿Debería entrar ya?",
        options: [
            { text: "Entra despacito...", nextScene: "pool_enter" },
            { text: "¡Tírate de golpe!", nextScene: "pool_splash" }
        ]
    },
    "pool_enter": {
        image: "img/pool_wet.jpg",
        title: "Mojándose...",
        streamerMessage: "Ay, ay, ay... está fría. Esperen, se me ha bajado un tirante del bikini con el movimiento. No miren.",
        options: [
            { text: "Respetamos (Mirar a otro lado)", nextScene: "pool_safe" },
            { text: "¡CLIP THAT! (Mantener la mirada)", nextScene: "pool_slip", type: "qte", difficult: 1.4, time: 5 }
        ]
    },
    "pool_slip": {
        image: "img/pool_oops.jpg",
        title: "Accidente evitado (apenas)",
        streamerMessage: "¡Casi! Uff, eso estuvo cerca de ser ban. Chat, son unos pervertidos, los vi haciendo clip.",
        options: [
            { text: "Jugar con el flotador", nextScene: "pool_toy" },
            { text: "Salir del agua", nextScene: "start" }
        ]
    },

    // --- RAMA CHATTING ---
    "chatting_close": {
        image: "img/face_close.jpg",
        title: "Face to Face",
        streamerMessage: "Me gusta tenerlos cerca. ¿Saben? A veces me siento sola aquí... ¿Me acompañan un rato más?",
        options: [
            { text: "Susurrarle algo bonito", nextScene: "asmr_mode" },
            { text: "Donar 100 Subs (Simp King)", nextScene: "simp_king" }
        ]
    },

    // --- FINALES / ESPECIFICAS ---
    "qte_fail": {
        image: "img/censored.jpg", // Imagen de TV estática o logo de 'Technical Difficulties'
        title: "⚠️ SEÑAL INTERRUMPIDA",
        streamerMessage: "¡Hey! ¡No pueden pedirme eso! Los moderadores han puesto el modo lento. Se pasaron de la raya.",
        options: [
            { text: "Pedir perdón y reiniciar", nextScene: "start" }
        ]
    },
    "default": {
        image: "https://via.placeholder.com/1280x720/111/fff?text=Stream+Offline",
        title: "Offline",
        streamerMessage: "...",
        options: [{ text: "Inicio", nextScene: "start" }]
    }
};

// ==========================================
// LÓGICA DEL SISTEMA
// ==========================================

const ui = {
    img: document.getElementById('stream-character'),
    title: document.getElementById('scene-title'),
    chat: document.getElementById('chat-container'),
    options: document.getElementById('options-container'),
    qteOverlay: document.getElementById('qte-overlay'),
    qteBar: document.getElementById('qte-bar'),
    qteTimer: document.getElementById('qte-timer'),
    qteCountdownContainer: document.getElementById('qte-countdown-container'),
    qteCountdown: document.getElementById('qte-countdown'),
    qteMainContent: document.getElementById('qte-main-content')
};

let qteActive = false;
let qteProgress = 0;
let qteInterval = null;
let qteDecayInterval = null;

// Configuración simulada de usuarios
const randomUsers = ["SimpCommander", "GhostRider", "KekW_User", "Mod_Hammer", "TwitchPolice", "LinaFan123"];
const randomComments = ["OMG", "Cuidado con el ToS", "BANNED?", "Jajajaja", "👀", "Momento épico", "Clip it!"];

function loadScene(sceneId) {
    const scene = story[sceneId] || story["default"];

    ui.img.style.opacity = 0; // Efecto fade simple

    setTimeout(() => {
        ui.img.src = scene.image;
        ui.img.onerror = function () { 
            this.onerror = null;
            this.src = 'https://via.placeholder.com/1280x720/333/fff?text=Imagen+No+Cargada'; 
        };
        ui.img.onload = () => { ui.img.style.opacity = 1; };

        ui.title.innerText = scene.title;
        addChatMessage("StreamerHost", scene.streamerMessage, "text-purple-400 font-bold", true);
        renderOptions(scene.options);
        simulateRandomChat();
    }, 200);
}

function renderOptions(options) {
    ui.options.innerHTML = "";

    options.forEach(opt => {
        const btn = document.createElement('button');
        // Distinguimos visualmente las opciones "Risky" (QTE)
        const isQte = opt.type === "qte";
        const baseClass = "w-full font-semibold py-3 px-4 rounded transition-all duration-200 text-left text-sm border shadow-sm mb-2 relative overflow-hidden group ";
        const colorClass = isQte
            ? "bg-pink-900 hover:bg-pink-700 border-pink-600 text-pink-100 animate-pulse"
            : "bg-purple-700 hover:bg-purple-600 border-purple-900 text-white";

        btn.className = baseClass + colorClass;

        // Icono de candado o fuego para QTE
        const icon = isQte ? "🔥 " : "";
        btn.innerText = icon + opt.text;

        btn.onclick = () => {
            if (isQte) {
                // Iniciar minijuego
                startQTE(opt);
            } else {
                // Flujo normal
                addChatMessage("Tú", opt.text, "text-green-400 font-bold");
                loadScene(opt.nextScene);
            }
        };

        ui.options.appendChild(btn);
    });
}

// ==========================================
// SISTEMA QTE (Quick Time Event)
// ==========================================

function startQTE(optionData) {
    // 1. Mostrar overlay y UI de countdown
    ui.qteOverlay.classList.remove('hidden');
    ui.qteOverlay.classList.add('flex');
    ui.qteMainContent.classList.add('hidden');
    ui.qteCountdownContainer.classList.remove('hidden');
    ui.qteCountdownContainer.classList.add('flex');

    let countdown = 3;
    ui.qteCountdown.innerText = countdown;

    const countdownInterval = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            ui.qteCountdown.innerText = countdown;
        } else {
            clearInterval(countdownInterval);
            ui.qteCountdownContainer.classList.add('hidden');
            ui.qteCountdownContainer.classList.remove('flex');
            ui.qteMainContent.classList.remove('hidden');
            ui.qteMainContent.classList.add('flex');
            beginActualQTE(optionData);
        }
    }, 1000);
}

function beginActualQTE(optionData) {
    // 1. Preparar UI del QTE principal
    qteActive = true;
    qteProgress = 15; // Empezar con un poco de ventaja visual
    updateQTEBar();

    // Parámetros de dificultad
    const difficulty = optionData.difficult || 1.0;
    const timeLimit = optionData.time || 5;
    let timeLeft = timeLimit;

    // 2. Timer de cuenta regresiva del QTE
    ui.qteTimer.innerText = timeLeft.toFixed(2);

    qteInterval = setInterval(() => {
        timeLeft -= 0.1;
        ui.qteTimer.innerText = Math.max(0, timeLeft).toFixed(2);

        if (timeLeft <= 0) {
            endQTE(false, optionData); // Se acabó el tiempo
        }
    }, 100);

    // 3. Decay (La barra baja sola)
    qteDecayInterval = setInterval(() => {
        if (qteProgress > 0) {
            qteProgress -= (0.4 * difficulty);
            updateQTEBar();
        }
    }, 50);
}


function updateQTEBar() {
    // Limitar entre 0 y 100
    if (qteProgress < 0) qteProgress = 0;
    if (qteProgress > 100) qteProgress = 100;

    ui.qteBar.style.width = qteProgress + "%";

    // Cambiar color según progreso
    if (qteProgress > 80) ui.qteBar.classList.replace('from-pink-600', 'from-green-500');
    else ui.qteBar.classList.replace('from-green-500', 'from-pink-600');
}

// Listener para clicks y teclado
function handleInput() {
    if (!qteActive) return;

    // Sumar progreso por cada interacción
    qteProgress += 6;
    updateQTEBar();

    // Efecto visual en el click
    const shake = document.getElementById('stream-character');
    shake.classList.add('shake');
    setTimeout(() => shake.classList.remove('shake'), 200);

    // Chequear victoria
    if (qteProgress >= 100) {
        endQTE(true, currentQTEData);
    }
}

// Guardamos la data actual para usarla dentro del handler
let currentQTEData = null;
const originalStartQTE = startQTE;
startQTE = (data) => {
    currentQTEData = data;
    originalStartQTE(data);
}

// Event Listeners Globales para el QTE
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && qteActive) {
        e.preventDefault(); // Evitar scroll
        handleInput();
    }
});

ui.qteOverlay.addEventListener('click', handleInput); // Click en pantalla también sirve

function endQTE(success, optionData) {
    qteActive = false;
    clearInterval(qteInterval);
    clearInterval(qteDecayInterval);

    ui.qteOverlay.classList.add('hidden');
    ui.qteOverlay.classList.remove('flex');
    
    // Asegurarse de que el contenido principal del QTE esté oculto para la próxima vez
    ui.qteMainContent.classList.add('hidden');
    ui.qteMainContent.classList.remove('flex');


    if (success) {
        // Éxito: Cargar escena subida de tono
        addChatMessage("Sistema", "¡Reto superado!", "text-green-500 font-black");
        loadScene(optionData.nextScene);
    } else {
        // Fallo: Escena de error o regaño
        addChatMessage("Sistema", "Fallaste... La tensión fue demasiado.", "text-red-500 font-black");
        loadScene("qte_fail");
    }
}

// ==========================================
// CHAT & UTILIDADES
// ==========================================

function addChatMessage(username, message, userClass = "text-gray-300 font-bold", isStreamer = false) {
    const msgDiv = document.createElement('div');
    msgDiv.className = "chat-animation leading-tight mb-1";

    let badge = "";
    if (isStreamer) badge = `<span class="inline-block w-4 h-4 bg-red-600 rounded mr-1 align-middle" title="Broadcaster"></span>`;
    if (username === "Tú") badge = `<span class="inline-block w-4 h-4 bg-green-600 rounded mr-1 align-middle" title="VIP"></span>`;

    msgDiv.innerHTML = `
        <div class="text-xs text-gray-500">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        <div class="break-words">
            ${badge}
            <span class="${userClass}">${username}:</span> 
            <span class="${isStreamer ? 'text-white font-medium' : 'text-gray-300'}">${message}</span>
        </div>
    `;

    ui.chat.appendChild(msgDiv);
    ui.chat.scrollTop = ui.chat.scrollHeight;
}

function simulateRandomChat() {
    // Simula comentarios
    const count = Math.floor(Math.random() * 4) + 1;
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const user = randomUsers[Math.floor(Math.random() * randomUsers.length)];
            const text = randomComments[Math.floor(Math.random() * randomComments.length)];

            const msgDiv = document.createElement('div');
            msgDiv.className = "chat-animation leading-tight mb-1 opacity-60 text-xs";
            msgDiv.innerHTML = `
                <span class="font-bold" style="color: ${getRandomColor()}">${user}:</span> 
                <span class="text-gray-400">${text}</span>
            `;
            ui.chat.appendChild(msgDiv);
            ui.chat.scrollTop = ui.chat.scrollHeight;
        }, i * 600 + 300);
    }
}

function getRandomColor() {
    const colors = ["#FF4500", "#00FF7F", "#1E90FF", "#FF69B4", "#ADFF2F"];
    return colors[Math.floor(Math.random() * colors.length)];
}

window.onload = () => {
    loadScene("start");
};