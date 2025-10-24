// ===========================================
// PORTFOLIO WEB - BRYAM MARROQUIN
// JavaScript para funcionalidades interactivas
// ===========================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio de Bryam Marroquin cargado correctamente');
    
    // Inicializar todas las funcionalidades
    initNavigation();
    initContactForm();
    initScrollEffects();
    initMobileMenu();
});

// ===========================================
// NAVEGACIÓN Y MENÚ MÓVIL
// ===========================================

/**
 * Función para inicializar la navegación y menú móvil
 * Maneja el menú hamburguesa y la navegación suave
 */
function initNavigation() {
    // Obtener elementos del DOM
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Función para alternar el menú móvil
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    }
    
    // Event listener para el botón hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Cerrar menú móvil al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Navegación suave entre secciones
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevenir comportamiento por defecto
            
            // Obtener el ID de la sección desde el atributo href
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calcular posición con offset para la navegación fija
                const offsetTop = targetSection.offsetTop - 80;
                
                // Scroll suave hacia la sección
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===========================================
// FORMULARIO DE CONTACTO
// ===========================================

/**
 * Función para manejar el formulario de contacto
 * Captura el envío y muestra mensaje en consola
 */
function initContactForm() {
    // Obtener el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Event listener para el envío del formulario
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir envío por defecto
            
            // Obtener datos del formulario
            const formData = new FormData(contactForm);
            const nombre = formData.get('nombre');
            const email = formData.get('email');
            const mensaje = formData.get('mensaje');
            
            // Validar que todos los campos estén completos
            if (!nombre || !email || !mensaje) {
                alert('Por favor, completa todos los campos del formulario.');
                return;
            }
            
            // Validar formato de email básico
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, ingresa un email válido.');
                return;
            }
            
            // Simular envío del formulario
            console.log('Formulario enviado correctamente');
            console.log('Datos del formulario:', {
                nombre: nombre,
                email: email,
                mensaje: mensaje,
                timestamp: new Date().toISOString()
            });
            
            // Mostrar mensaje de éxito al usuario
            showSuccessMessage();
            
            // Limpiar el formulario
            contactForm.reset();
        });
    }
}

/**
 * Función para mostrar mensaje de éxito
 * Crea un mensaje temporal en la página
 */
function showSuccessMessage() {
    // Crear elemento de mensaje
    const successMessage = document.createElement('div');
    successMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #d946ef, #ef4444);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        ">
            ✅ ¡Mensaje enviado correctamente!
        </div>
    `;
    
    // Añadir estilos de animación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Añadir mensaje al DOM
    document.body.appendChild(successMessage);
    
    // Remover mensaje después de 3 segundos
    setTimeout(() => {
        successMessage.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(successMessage);
            document.head.removeChild(style);
        }, 300);
    }, 3000);
}

// ===========================================
// EFECTOS DE SCROLL
// ===========================================

/**
 * Función para inicializar efectos de scroll
 * Añade animaciones cuando los elementos entran en vista
 */
function initScrollEffects() {
    // Crear observer para detectar cuando elementos entran en vista
    const observerOptions = {
        threshold: 0.1, // Activar cuando el 10% del elemento sea visible
        rootMargin: '0px 0px -50px 0px' // Margen adicional
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Añadir clase de animación cuando el elemento es visible
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que deben animarse
    const animatedElements = document.querySelectorAll('.experience-card, .skill-card, .project-card');
    
    animatedElements.forEach(element => {
        // Configurar estado inicial
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Añadir al observer
        observer.observe(element);
    });
}

// ===========================================
// MENÚ MÓVIL AVANZADO
// ===========================================

/**
 * Función para manejar el menú móvil con animaciones
 * Incluye efectos visuales para el botón hamburguesa
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        // Función para animar el botón hamburguesa
        function animateHamburger() {
            const bars = hamburger.querySelectorAll('.bar');
            
            if (hamburger.classList.contains('active')) {
                // Animación para X
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                // Animación para hamburguesa
                bars[0].style.transform = 'rotate(0deg) translate(0px, 0px)';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'rotate(0deg) translate(0px, 0px)';
            }
        }
        
        // Añadir estilos de transición a las barras
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transition = 'all 0.3s ease';
        });
        
        // Event listener con animación
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            animateHamburger();
        });
    }
}

// ===========================================
// EFECTOS ADICIONALES
// ===========================================

/**
 * Función para añadir efectos de hover a las tarjetas
 * Mejora la experiencia visual del usuario
 */
function addHoverEffects() {
    // Efecto de hover para las tarjetas de proyectos
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto de hover para las tarjetas de habilidades
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 12px 24px rgba(217, 70, 239, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
        });
    });
}

// ===========================================
// UTILIDADES
// ===========================================

/**
 * Función para validar email
 * @param {string} email - Email a validar
 * @returns {boolean} - True si el email es válido
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Función para formatear fecha
 * @param {Date} date - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
function formatDate(date) {
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// ===========================================
// INICIALIZACIÓN ADICIONAL
// ===========================================

// Añadir efectos de hover después de que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    addHoverEffects();
    
    // Añadir efecto de parallax sutil al scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
});

// ===========================================
// MANEJO DE ERRORES
// ===========================================

// Función global para manejar errores
window.addEventListener('error', function(e) {
    console.error('Error en el portfolio:', e.error);
});

// Función para manejar errores de recursos no cargados
window.addEventListener('unhandledrejection', function(e) {
    console.error('Error no manejado:', e.reason);
});

// ===========================================
// INFORMACIÓN DE DESARROLLO
// ===========================================

console.log(`
🚀 Portfolio de Bryam Marroquin - Ingeniero Electromecánico
📧 Contacto: Disponible a través del formulario
🔧 Especialidades: Automatización, PLC, Control Industrial
💻 Desarrollado con: HTML5, CSS3, JavaScript Vanilla
`);

// Exportar funciones para uso externo (si es necesario)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initContactForm,
        initScrollEffects,
        isValidEmail,
        formatDate
    };
}


