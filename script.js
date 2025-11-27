// Configuración de la fecha de la cena
const eventDate = new Date('2025-12-11T19:30:00');

// Función para crear copos de nieve
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.innerHTML = '❄';
    
    // Tamaño aleatorio
    const size = Math.random() * 1.5 + 0.5;
    snowflake.style.fontSize = size + 'em';
    
    // Posición inicial aleatoria
    snowflake.style.left = Math.random() * 100 + '%';
    
    // Velocidad aleatoria
    const duration = Math.random() * 3 + 2; // 2-5 segundos
    snowflake.style.animationDuration = duration + 's';
    
    // Deriva horizontal aleatoria
    const drift = (Math.random() - 0.5) * 200;
    snowflake.style.setProperty('--drift', drift + 'px');
    
    // Delay aleatorio
    snowflake.style.animationDelay = Math.random() * 2 + 's';
    
    document.getElementById('snowContainer').appendChild(snowflake);
    
    // Remover el copo después de que termine la animación
    setTimeout(() => {
        snowflake.remove();
    }, (duration + 2) * 1000);
}

// Crear copos de nieve continuamente
function startSnowfall() {
    // Crear copos iniciales
    for (let i = 0; i < 50; i++) {
        setTimeout(() => createSnowflake(), i * 200);
    }
    
    // Continuar creando copos cada cierto tiempo
    setInterval(() => {
        createSnowflake();
    }, 300);
}

// Función para actualizar el contador
function updateCountdown() {
    const now = new Date();
    const timeLeft = eventDate - now;
    
    if (timeLeft <= 0) {
        // Si la fecha ya pasó, mostrar mensaje
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    
    // Calcular días, horas, minutos y segundos
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    // Actualizar el DOM con formato de dos dígitos
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Inicializar
startSnowfall();
updateCountdown();

// Actualizar el contador cada segundo
setInterval(updateCountdown, 1000);

