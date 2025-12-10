// Preloader - 5 segundos
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('mainContent');
    const logoCenter = document.querySelector('.logo-center');
    const videoElement = document.getElementById('preloaderVideo');
    const orbitLogo = document.getElementById('orbitLogo');
    const headerLogo = document.getElementById('headerLogo');
    const mainLogo = document.getElementById('mainLogo');
    
    // Configurar el video para que no muestre controles
    videoElement.autoplay = true;
    videoElement.loop = true;
    videoElement.muted = true;
    videoElement.playsInline = true;
    videoElement.controls = false;
    
    // Manejar errores del video
    videoElement.onerror = function() {
        console.error('Error al cargar el video');
        
        const errorMsg = document.createElement('div');
        errorMsg.style.position = 'absolute';
        errorMsg.style.top = '50%';
        errorMsg.style.left = '50%';
        errorMsg.style.transform = 'translate(-50%, -50%)';
        errorMsg.style.background = 'rgba(255, 0, 0, 0.8)';
        errorMsg.style.color = 'white';
        errorMsg.style.padding = '15px 25px';
        errorMsg.style.borderRadius = '10px';
        errorMsg.style.zIndex = '1000';
        errorMsg.style.textAlign = 'center';
        errorMsg.innerHTML = '⚠️ Error al cargar el video<br><small>Verifica la ruta: MEDIA/IMG_4931.MOV</small>';
        document.querySelector('.video-container').appendChild(errorMsg);
        
        setTimeout(() => {
            const placeholder = document.createElement('div');
            placeholder.className = 'logo-placeholder';
            placeholder.innerHTML = '<span>Crew</span>School<br>Fundación';
            document.querySelector('.video-container').appendChild(placeholder);
        }, 3000);
    };
    
    // Manejar errores de las imágenes del logo
    function handleLogoError(imgElement, altText) {
        imgElement.onerror = function() {
            console.error(`Error al cargar el logo: ${altText}`);
            
            // Reemplazar con icono de avión si el logo no carga
            if (imgElement.id === 'orbitLogo') {
                imgElement.outerHTML = '<i class="fas fa-paper-plane" style="font-size: 3.8rem; color: var(--primary-blue);"></i>';
            } else if (imgElement.id === 'headerLogo') {
                imgElement.outerHTML = '<i class="fas fa-paper-plane" style="font-size: 2rem; color: var(--secondary-orange);"></i>';
            } else if (imgElement.id === 'mainLogo') {
                imgElement.outerHTML = '<i class="fas fa-school" style="font-size: 3rem; color: var(--primary-blue);"></i>';
            }
        };
    }
    
    // Aplicar manejo de errores a todos los logos
    handleLogoError(orbitLogo, 'Logo orbitante');
    handleLogoError(headerLogo, 'Logo del header');
    handleLogoError(mainLogo, 'Logo principal');
    
    // Video cargado correctamente
    videoElement.onloadeddata = function() {
        console.log('✅ Video cargado correctamente');
    };
    
    // Agregar animación de pulso al logo
    logoCenter.style.animation = 'logoPulse 2s ease-in-out infinite';
    
    // Inicializar fondo de aviones de papel
    initPaperPlanesBackground();
    
    // Inicializar interactividad de las tarjetas
    initCardInteractions();
    
    // Inicializar efecto especial para Antioquia
    initAntioquiaEffect();
    
    // Esperar 5 segundos antes de ocultar el preloader
    setTimeout(function() {
        videoElement.pause();
        
        preloader.style.opacity = '0';
        preloader.style.transform = 'scale(1.1)';
        preloader.style.transition = 'opacity 1s ease, transform 1s ease';
        
        setTimeout(function() {
            preloader.style.display = 'none';
            mainContent.style.display = 'block';
            mainContent.style.animation = 'fadeIn 0.8s ease';
            
            // Inicializar animaciones de las secciones
            document.querySelectorAll('.info-card').forEach((card, index) => {
                card.style.animation = `fadeIn 0.8s ease ${index * 0.1 + 0.5}s both`;
            });
            
            // Inicializar carrusel
            initCarousel();
            
            // Inicializar navegación activa
            initActiveNavigation();
            
            // Inicializar botón Hangar Virtual
            initHangarButton();
            
            // Inicializar botón de WhatsApp
            initWhatsAppButton();
        }, 1000);
    }, 5000);
});

// === FUNCIONALIDAD PARA EL BOTÓN HANGAR VIRTUAL ===

// Efecto de sonido opcional al hacer hover
function playHangarSound() {
    // Puedes agregar un sonido suave aquí si lo deseas
    console.log("¡Hangar Virtual listo para despegar!");
}

// Contador de niños en línea (efecto visual)
function updateOnlineCounter() {
    const badge = document.querySelector('.hangar-badge');
    if (badge) {
        // Número aleatorio entre 15-50 para simular niños conectados
        const onlineCount = Math.floor(Math.random() * 35) + 15;
        badge.innerHTML = `<i class="fas fa-users"></i>`;
        badge.setAttribute('data-count', onlineCount);
        
        // Efecto especial cuando hay muchos niños
        if (onlineCount > 40) {
            badge.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
        } else {
            badge.style.background = 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)';
        }
        
        // Mostrar tooltip con el número real
        badge.title = `${onlineCount} niños están en línea ahora`;
    }
}

// Inicializar el botón Hangar Virtual
function initHangarButton() {
    const hangarBtn = document.querySelector('.hangar-virtual-btn');
    const hangarContainer = document.querySelector('.hangar-container');
    
    if (hangarBtn && hangarContainer) {
        // Efecto hover
        hangarContainer.addEventListener('mouseenter', function() {
            playHangarSound();
            
            // Añadir partículas de estrellas
            createStarParticles();
            
            // Actualizar contador
            updateOnlineCounter();
        });
        
        // Efecto click
        hangarBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animación de despegue
            hangarContainer.style.transform = 'scale(1.2)';
            hangarContainer.style.transition = 'all 0.5s ease';
            
            // Crear efecto de despegue
            createTakeoffEffect();
            
            // Redirigir después de la animación
            setTimeout(function() {
                window.location.href = 'hangarvirtual.html';
            }, 500);
        });
        
        // Actualizar contador cada 30 segundos
        setInterval(updateOnlineCounter, 30000);
        
        // Inicializar contador
        updateOnlineCounter();
        
        console.log('✅ Botón Hangar Virtual inicializado');
    }
}

// Crear efecto de partículas estelares
function createStarParticles() {
    const hangarBtn = document.querySelector('.hangar-virtual-btn');
    if (!hangarBtn) return;
    
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = '4px';
        star.style.height = '4px';
        star.style.background = '#f1c40f';
        star.style.borderRadius = '50%';
        star.style.top = '50%';
        star.style.left = '50%';
        star.style.zIndex = '1001';
        star.style.pointerEvents = 'none';
        star.style.filter = 'blur(1px)';
        
        hangarBtn.appendChild(star);
        
        // Animación aleatoria
        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 40;
        const duration = 800 + Math.random() * 400;
        
        const animation = star.animate([
            { 
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1 
            },
            { 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0 
            }
        ], {
            duration: duration,
            easing: 'ease-out'
        });
        
        // Eliminar estrella después de la animación
        animation.onfinish = () => {
            star.remove();
        };
    }
}

// Crear efecto de despegue
function createTakeoffEffect() {
    const hangarBtn = document.querySelector('.hangar-virtual-btn');
    if (!hangarBtn) return;
    
    // Crear humo de despegue
    for (let i = 0; i < 15; i++) {
        const smoke = document.createElement('div');
        smoke.style.position = 'absolute';
        smoke.style.width = '20px';
        smoke.style.height = '20px';
        smoke.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(189,195,199,0.3) 70%)';
        smoke.style.borderRadius = '50%';
        smoke.style.bottom = '0';
        smoke.style.left = '50%';
        smoke.style.transform = 'translateX(-50%)';
        smoke.style.zIndex = '1001';
        smoke.style.pointerEvents = 'none';
        smoke.style.filter = 'blur(3px)';
        
        hangarBtn.appendChild(smoke);
        
        // Animación del humo
        const animation = smoke.animate([
            { 
                transform: 'translateX(-50%) scale(0.5)',
                opacity: 1,
                bottom: '0'
            },
            { 
                transform: `translateX(${-50 + (Math.random() * 40 - 20)}%) scale(${2 + Math.random()})`,
                opacity: 0,
                bottom: '100px'
            }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'ease-out'
        });
        
        // Eliminar humo después de la animación
        animation.onfinish = () => {
            smoke.remove();
        };
    }
}

// === FUNCIONALIDAD PARA EL BOTÓN DE WHATSAPP ===

// Inicializar botón de WhatsApp
function initWhatsAppButton() {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    const whatsappContainer = document.querySelector('.whatsapp-container');
    
    if (whatsappBtn && whatsappContainer) {
        // Efecto hover
        whatsappContainer.addEventListener('mouseenter', function() {
            // Crear partículas verdes
            createWhatsAppParticles();
            
            // Reproducir sonido de notificación
            playWhatsAppSound();
            
            // Actualizar notificación
            updateWhatsAppNotification();
        });
        
        // Efecto al hacer clic
        whatsappBtn.addEventListener('click', function(e) {
            // Animación de clic
            whatsappContainer.style.transform = 'scale(0.9)';
            
            // Restaurar tamaño después de 200ms
            setTimeout(() => {
                whatsappContainer.style.transform = 'scale(1)';
            }, 200);
            
            // Efecto de ondas
            createWhatsAppRipples();
            
            // Registrar en analytics
            logWhatsAppClick();
        });
        
        // Inicializar notificación
        initWhatsAppNotification();
        
        console.log('✅ Botón de WhatsApp inicializado');
    }
}

// Crear partículas verdes para WhatsApp
function createWhatsAppParticles() {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    if (!whatsappBtn) return;
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = '#25D366';
        particle.style.borderRadius = '50%';
        particle.style.top = '50%';
        particle.style.left = '50%';
        particle.style.zIndex = '998';
        particle.style.pointerEvents = 'none';
        particle.style.filter = 'blur(1px)';
        
        whatsappBtn.appendChild(particle);
        
        // Animación aleatoria
        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 30;
        const duration = 600 + Math.random() * 300;
        
        const animation = particle.animate([
            { 
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1 
            },
            { 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0 
            }
        ], {
            duration: duration,
            easing: 'ease-out'
        });
        
        // Eliminar partícula después de la animación
        animation.onfinish = () => {
            particle.remove();
        };
    }
}

// Crear efecto de ondas para WhatsApp
function createWhatsAppRipples() {
    const whatsappCircle = document.querySelector('.whatsapp-circle');
    if (!whatsappCircle) return;
    
    for (let i = 0; i < 3; i++) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '70px';
        ripple.style.height = '70px';
        ripple.style.border = '2px solid #25D366';
        ripple.style.borderRadius = '50%';
        ripple.style.top = '50%';
        ripple.style.left = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.zIndex = '997';
        ripple.style.pointerEvents = 'none';
        ripple.style.opacity = '0.7';
        
        whatsappCircle.parentElement.appendChild(ripple);
        
        // Animación de onda
        const animation = ripple.animate([
            { 
                transform: 'translate(-50%, -50%) scale(0.8)',
                opacity: 0.7 
            },
            { 
                transform: 'translate(-50%, -50%) scale(2)',
                opacity: 0 
            }
        ], {
            duration: 800 + (i * 200),
            easing: 'ease-out',
            delay: i * 100
        });
        
        // Eliminar onda después de la animación
        animation.onfinish = () => {
            ripple.remove();
        };
    }
}

// Sonido de notificación de WhatsApp
function playWhatsAppSound() {
    // Puedes agregar un sonido aquí si lo deseas
    // const sound = new Audio('notification.mp3');
    // sound.volume = 0.3;
    // sound.play().catch(e => console.log("Sonido no disponible"));
    
    console.log("💬 Sonido de WhatsApp (simulado)");
}

// Actualizar notificación de WhatsApp
function updateWhatsAppNotification() {
    const notification = document.querySelector('.whatsapp-notification');
    if (notification) {
        // Cambiar entre 1-3 notificaciones aleatorias
        const count = Math.floor(Math.random() * 3) + 1;
        notification.textContent = count;
        
        // Cambiar color si hay muchas notificaciones
        if (count > 2) {
            notification.style.background = 'linear-gradient(135deg, #FF3333 0%, #CC0000 100%)';
        } else {
            notification.style.background = 'linear-gradient(135deg, #25D366 0%, #1EBEA5 100%)';
        }
        
        // Actualizar tooltip
        notification.title = `${count} mensaje${count > 1 ? 's' : ''} sin leer`;
    }
}

// Inicializar sistema de notificaciones
function initWhatsAppNotification() {
    // Actualizar notificación cada 30 segundos
    setInterval(updateWhatsAppNotification, 30000);
    
    // También actualizar al interactuar con la página
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            updateWhatsAppNotification();
        }
    });
    
    // Inicializar contador
    updateWhatsAppNotification();
}

// Registrar clics en WhatsApp (para analytics)
function logWhatsAppClick() {
    const timestamp = new Date().toISOString();
    console.log(`📱 WhatsApp click registrado: ${timestamp}`);
    
    // Aquí podrías enviar a Google Analytics o similar
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', 'whatsapp_click', {
    //         'event_category': 'engagement',
    //         'event_label': 'whatsapp_contact'
    //     });
    // }
}

// EFECTO ESPECIAL PARA LA SECCIÓN ANTIOQUIA (REDISEÑADA)
function initAntioquiaEffect() {
    const antioquiaSection = document.getElementById('antioquiaSection');
    const dreamBtn = document.getElementById('dreamBtn');
    const featureCards = document.querySelectorAll('.feature-card');
    const municipioItems = document.querySelectorAll('.municipio-item');
    
    // Observador de intersección para activar animación
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Agregar clase para animación de revelación
                antioquiaSection.classList.add('visible');
                
                // Animación secuencial para las tarjetas de características
                featureCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        card.style.animation = `fadeIn 0.5s ease ${index * 0.2}s forwards`;
                    }, 100);
                });
                
                // Animación secuencial para los municipios
                municipioItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(10px)';
                        item.style.animation = `fadeIn 0.3s ease ${index * 0.05}s forwards`;
                    }, 300);
                });
            }
        });
    }, { threshold: 0.1 });
    
    if (antioquiaSection) observer.observe(antioquiaSection);
    
    // Efecto hover para tarjetas de características
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Efecto hover para municipios
    municipioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'rgba(201, 169, 106, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.background = 'rgba(255, 255, 255, 0.05)';
        });
        
        item.addEventListener('click', function() {
            const municipio = this.textContent;
            const municipiosInfo = {
                'Medellín': 'Capital de Antioquia, conocida como la Ciudad de la Eterna Primavera.',
                'Rionegro': 'Importante centro económico y cultural del oriente antioqueño.',
                'Marinilla': 'Pueblo patrimonio con gran riqueza cultural e histórica.',
                'Santuario': 'Municipio conocido por su belleza natural y tradiciones.',
                'El Carmen': 'Destino turístico con paisajes montañosos impresionantes.',
                'San Vicente': 'Municipio productor de café y con gran riqueza natural.',
                'Concepción': 'Pueblo pintoresco con arquitectura colonial bien conservada.',
                'Alejandría': 'Municipio conocido por su paisaje montañoso y tranquilidad.',
                'San Rafael': 'Destino ecoturístico con ríos y cascadas naturales.',
                'San Carlos': 'Municipio con gran riqueza hídrica y paisajística.',
                'Guatapé': 'Famoso por la Piedra del Peñol y sus zócalos coloridos.',
                'Jardín': 'Pueblo patrimonio con arquitectura colonial y cultura cafetera.'
            };
            
            const info = municipiosInfo[municipio] || 'Municipio de Antioquia que será parte de nuestro programa educativo itinerante.';
            alert(`🏔️ ${municipio} - Antioquia\n\n${info}\n\nPronto llegaremos con nuestros programas educativos y experiencias aéreas para los niños y jóvenes de este municipio.`);
        });
    });
}

// INTERACTIVIDAD DE TARJETAS DE IMPACTO
function initCardInteractions() {
    const impactCards = document.querySelectorAll('.info-card');
    
    impactCards.forEach(card => {
        // Evento para dispositivos táctiles
        card.addEventListener('touchstart', function(e) {
            e.preventDefault();
            this.classList.add('touch-active');
            
            // Remover la clase después de 1 segundo (cuando el usuario retira el dedo)
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 1000);
        });
        
        // Evento para mouse (hover)
        card.addEventListener('mouseenter', function() {
            if (!('ontouchstart' in window)) {
                // Solo para dispositivos no táctiles
                this.classList.add('touch-active');
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('touch-active');
        });
        
        // Evento de clic para mantener el efecto por más tiempo
        card.addEventListener('click', function(e) {
            if ('ontouchstart' in window) {
                // Solo para dispositivos táctiles
                e.preventDefault();
                this.classList.add('touch-active');
                
                // Remover después de 2 segundos para dar tiempo a leer
                setTimeout(() => {
                    this.classList.remove('touch-active');
                }, 2000);
            }
        });
    });
}

// FONDO DE AVIONES DE PAPEL ANIMADOS
function initPaperPlanesBackground() {
    const planesBg = document.getElementById('paper-planes-bg');
    
    // Colores para los aviones (azul, verde Antioquia, naranja)
    const planeColors = ['#1e5bc6', '#006837', '#ff9900'];
    
    // Crear 8 aviones de papel con diferentes trayectorias y colores
    for (let i = 1; i <= 8; i++) {
        const paperPlane = document.createElement('div');
        paperPlane.className = 'paper-plane';
        
        // Tamaño aleatorio
        const size = 50 + Math.random() * 30;
        paperPlane.style.width = `${size}px`;
        paperPlane.style.height = `${size}px`;
        
        // Posición inicial aleatoria
        const startX = Math.random() * 100;
        const startY = 150 + Math.random() * 100;
        paperPlane.style.left = `${startX}%`;
        paperPlane.style.bottom = `${startY}px`;
        
        // Color del avión
        const planeColor = planeColors[i % planeColors.length];
        
        // Crear cuerpo del avión de papel
        const planeBody = document.createElement('div');
        planeBody.className = 'plane-body';
        
        // Ala del avión (triángulo grande)
        const planeWing = document.createElement('div');
        planeWing.className = 'plane-wing';
        planeWing.style.borderBottomColor = planeColor;
        
        // Fuselaje (cuerpo central)
        const planeFuselage = document.createElement('div');
        planeFuselage.className = 'plane-fuselage';
        planeFuselage.style.backgroundColor = planeColor;
        
        // Cola del avión (triángulo pequeño)
        const planeTail = document.createElement('div');
        planeTail.className = 'plane-tail';
        planeTail.style.borderBottomColor = planeColor;
        
        planeBody.appendChild(planeWing);
        planeBody.appendChild(planeFuselage);
        planeBody.appendChild(planeTail);
        paperPlane.appendChild(planeBody);
        
        // Asignar diferentes animaciones a cada avión
        const animationDuration = 15 + Math.random() * 20; // Entre 15 y 35 segundos
        const animationDelay = Math.random() * 10; // Delay aleatorio
        
        let flyAnimation;
        switch(i) {
            case 1:
                flyAnimation = `paperPlaneFly1 ${animationDuration}s linear ${animationDelay}s infinite`;
                break;
            case 2:
                flyAnimation = `paperPlaneFly2 ${animationDuration}s linear ${animationDelay}s infinite`;
                break;
            case 3:
                flyAnimation = `paperPlaneFly3 ${animationDuration + 5}s linear ${animationDelay}s infinite`;
                break;
            case 4:
                flyAnimation = `paperPlaneFly4 ${animationDuration + 5}s linear ${animationDelay}s infinite`;
                break;
            case 5:
                flyAnimation = `paperPlaneFly5 ${animationDuration + 10}s linear ${animationDelay}s infinite`;
                break;
            case 6:
                flyAnimation = `paperPlaneFly6 ${animationDuration + 10}s linear ${animationDelay}s infinite`;
                break;
            case 7:
                flyAnimation = `paperPlaneFly7 ${animationDuration}s linear ${animationDelay}s infinite`;
                break;
            case 8:
                flyAnimation = `paperPlaneFly8 ${animationDuration}s linear ${animationDelay}s infinite`;
                break;
        }
        
        paperPlane.style.animation = flyAnimation;
        
        // Animación de bamboleo para el avión
        planeBody.style.animation = `paperPlaneWobble ${3 + Math.random() * 4}s ease-in-out infinite alternate`;
        
        // Opacidad aleatoria para mayor realismo
        paperPlane.style.opacity = `${0.7 + Math.random() * 0.2}`;
        
        planesBg.appendChild(paperPlane);
    }
    
    // Añadir nubes decorativas
    for (let i = 1; i <= 5; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        
        const cloudWidth = 100 + Math.random() * 120;
        const cloudHeight = cloudWidth * 0.4;
        
        cloud.style.width = `${cloudWidth}px`;
        cloud.style.height = `${cloudHeight}px`;
        cloud.style.top = `${20 + Math.random() * 50}%`;
        cloud.style.left = `${Math.random() * 100}%`;
        cloud.style.opacity = `${0.7 + Math.random() * 0.2}`;
        
        cloud.style.animation = `cloudFloat ${40 + Math.random() * 40}s linear infinite`;
        cloud.style.animationDelay = `${Math.random() * 15}s`;
        
        // Crear protuberancias de la nube
        const cloudBubble1 = document.createElement('div');
        cloudBubble1.style.position = 'absolute';
        cloudBubble1.style.width = `${cloudHeight}px`;
        cloudBubble1.style.height = `${cloudHeight}px`;
        cloudBubble1.style.background = 'white';
        cloudBubble1.style.borderRadius = '50%';
        cloudBubble1.style.top = `-${cloudHeight/2}px`;
        cloudBubble1.style.left = `${cloudWidth*0.2}px`;
        
        const cloudBubble2 = document.createElement('div');
        cloudBubble2.style.position = 'absolute';
        cloudBubble2.style.width = `${cloudHeight*0.8}px`;
        cloudBubble2.style.height = `${cloudHeight*0.8}px`;
        cloudBubble2.style.background = 'white';
        cloudBubble2.style.borderRadius = '50%';
        cloudBubble2.style.top = `-${cloudHeight/3}px`;
        cloudBubble2.style.right = `${cloudWidth*0.3}px`;
        
        const cloudBubble3 = document.createElement('div');
        cloudBubble3.style.position = 'absolute';
        cloudBubble3.style.width = `${cloudHeight*0.6}px`;
        cloudBubble3.style.height = `${cloudHeight*0.6}px`;
        cloudBubble3.style.background = 'white';
        cloudBubble3.style.borderRadius = '50%';
        cloudBubble3.style.bottom = `-${cloudHeight/4}px`;
        cloudBubble3.style.left = `${cloudWidth*0.4}px`;
        
        cloud.appendChild(cloudBubble1);
        cloud.appendChild(cloudBubble2);
        cloud.appendChild(cloudBubble3);
        
        planesBg.appendChild(cloud);
    }
    
    console.log('✅ Fondo de aviones de papel animados inicializado');
}

// CARRUSEL DE IMÁGENES - JavaScript mejorado
function initCarousel() {
    const carouselSlide = document.getElementById('carouselSlide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const carouselDots = document.getElementById('carouselDots');
    
    let currentIndex = 0;
    const totalSlides = 3;
    const slideWidth = 100;
    
    // Crear puntos indicadores
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.dataset.index = i;
        dot.addEventListener('click', () => goToSlide(i));
        carouselDots.appendChild(dot);
    }
    
    // Actualizar posición del carrusel
    function updateCarousel() {
        carouselSlide.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
        
        // Actualizar puntos activos
        document.querySelectorAll('.carousel-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Ir a slide específico
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }
    
    // Siguiente slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }
    
    // Slide anterior
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    // Event listeners para botones
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Cambio automático cada 5 segundos
    let carouselInterval = setInterval(nextSlide, 5000);
    
    // Pausar el carrusel al pasar el mouse
    carouselSlide.parentElement.addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });
    
    // Reanudar al quitar el mouse
    carouselSlide.parentElement.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(nextSlide, 5000);
    });
    
    // Manejo de errores de imágenes del carrusel
    const carouselImages = ['slide1', 'slide3', 'slide4'];
    carouselImages.forEach((id, index) => {
        const img = document.getElementById(id);
        img.onerror = function() {
            console.error(`Error al cargar imagen del carrusel: MEDIA/Apadrina${index === 0 ? '' : ' ' + (index+1)}.jpg`);
            
            // Reemplazar con imagen placeholder temática
            const placeholderColors = ['#1e5bc6', '#0a2463', '#ff9900'];
            const placeholderTexts = ['Apadrina', 'Educación', 'Sueños'];
            
            img.src = `https://via.placeholder.com/800x600/${placeholderColors[index].substring(1)}/ffffff?text=Crew+School+${placeholderTexts[index]}`;
            img.alt = `Imagen ${index+1} del programa de apadrinamiento`;
            
            // Clasificar como vertical por defecto
            img.classList.add('vertical');
        };
    });
    
    // Inicializar
    updateCarousel();
}

// MENÚ MÓVIL MEJORADO
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const menuOverlay = document.getElementById('menuOverlay');
const navLinks = document.querySelectorAll('nav a');

// Función para alternar menú
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    
    // Prevenir scroll cuando el menú está abierto
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

// Event listeners para menú móvil
mobileMenuBtn.addEventListener('click', toggleMobileMenu);
menuOverlay.addEventListener('click', toggleMobileMenu);

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth <= 700) {
            toggleMobileMenu();
        }
        
        // Actualizar enlace activo
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// NAVEGACIÓN ACTIVA AL SCROLL
function initActiveNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('nav a');
    
    function setActiveLink() {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Observador de intersección para mejor rendimiento
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // También escuchar el scroll para compatibilidad
    window.addEventListener('scroll', setActiveLink);
}

// Suavizar el scroll al hacer clic en enlaces del menú
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Función para cambiar el video fácilmente
function cambiarVideoPreloader(nuevaRuta) {
    const videoElement = document.getElementById('preloaderVideo');
    
    const source = document.createElement('source');
    source.src = nuevaRuta;
    
    if (nuevaRuta.endsWith('.webm')) {
        source.type = 'video/webm';
    } else if (nuevaRuta.endsWith('.mp4') || nuevaRuta.endsWith('.mov')) {
        source.type = 'video/mp4';
    }
    
    videoElement.innerHTML = '';
    videoElement.appendChild(source);
    
    videoElement.autoplay = true;
    videoElement.loop = true;
    videoElement.muted = true;
    videoElement.playsInline = true;
    videoElement.controls = false;
    
    videoElement.load();
    videoElement.play().catch(e => console.log("Error al reproducir nuevo video:", e));
}

// Función para cambiar los logos fácilmente
function cambiarLogo(rutaNuevoLogo) {
    const logos = document.querySelectorAll('img[src*="MEDIA/NFCS.png"]');
    
    logos.forEach(logo => {
        logo.src = rutaNuevoLogo;
    });
    
    console.log(`Logos actualizados a: ${rutaNuevoLogo}`);
}

// Efecto de reducción del header al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.height = '65px';
        header.style.boxShadow = '0 4px 20px rgba(135, 206, 235, 0.2)';
    } else {
        header.style.height = '80px';
        header.style.boxShadow = '0 4px 25px rgba(135, 206, 235, 0.3)';
    }
});