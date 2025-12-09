/**
 * BLACK FRIDAY TOYOTA - ENHANCED EDITION
 * JavaScript com efeitos avançados
 */

document.addEventListener('DOMContentLoaded', function() {
    // Iniciar loading screen
    initLoadingScreen();
    
    // Criar elementos do DOM necessários
    createProgressBar();
    createAnimatedBackground();
    
    // Inicializar funcionalidades
    initProgressBar();
    initParallax();
    initParallaxSections();
    initBackToTop();
    initTiltEffect();
    initCountdown();
    initFormValidation();
    initPhoneMask();
    initHeaderScroll();
    initSmoothScroll();
    initMobileMenu();
    initGallery();
    initLightbox();
    initScrollAnimations();
    initRevealAnimations();
    
    console.log('🚗 Toyota Black Friday - Enhanced Edition carregada');
});

/* ========================================
   LOADING SCREEN
======================================== */
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loaderProgress = document.getElementById('loaderProgress');
    
    if (!loadingScreen || !loaderProgress) return;
    
    let progress = 0;
    const duration = 2000; // 2 segundos
    const interval = 30;
    const increment = (interval / duration) * 100;
    
    const progressInterval = setInterval(() => {
        progress += increment + (Math.random() * 2);
        
        if (progress >= 100) {
            progress = 100;
            loaderProgress.style.width = '100%';
            clearInterval(progressInterval);
            
            // Esconder loading screen
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = '';
            }, 400);
        } else {
            loaderProgress.style.width = progress + '%';
        }
    }, interval);
    
    // Garantir que o loading some mesmo se demorar
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = '';
    }, 3500);
}

/* ========================================
   BACK TO TOP BUTTON
======================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    // Mostrar/esconder botão baseado no scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Ação de clique
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ========================================
   PARALLAX SECTIONS
======================================== */
function initParallaxSections() {
    const parallaxSections = document.querySelectorAll('.parallax-section');
    
    if (parallaxSections.length === 0) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                parallaxSections.forEach(section => {
                    const rect = section.getBoundingClientRect();
                    const scrolled = window.innerHeight - rect.top;
                    const parallaxSpeed = 0.15;
                    
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const yPos = -(scrolled * parallaxSpeed);
                        section.style.setProperty('--parallax-y', `${yPos}px`);
                        
                        // Aplicar no pseudo-elemento via CSS custom property
                        const beforeElement = window.getComputedStyle(section, '::before');
                        section.style.cssText += `--parallax-translate: ${yPos}px`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ========================================
   DOM ELEMENT CREATION
======================================== */
function createProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.prepend(progressBar);
}

function createAnimatedBackground() {
    const animatedBg = document.createElement('div');
    animatedBg.className = 'animated-bg';
    animatedBg.innerHTML = `
        <div class="gradient-orb orb-1"></div>
        <div class="gradient-orb orb-2"></div>
        <div class="gradient-orb orb-3"></div>
    `;
    document.body.prepend(animatedBg);
}

/* ========================================
   PROGRESS BAR
======================================== */
function initProgressBar() {
    const progressBar = document.querySelector('.progress-bar');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

/* ========================================
   PARALLAX EFFECT
======================================== */
function initParallax() {
    const heroBackground = document.querySelector('.hero-background');
    const heroContent = document.querySelector('.hero-content');
    
    if (!heroBackground) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const heroHeight = document.querySelector('.hero').offsetHeight;
                
                if (scrollY < heroHeight) {
                    // Parallax no background
                    heroBackground.style.transform = `translateY(calc(-50% + ${scrollY * 0.3}px))`;
                    
                    // Fade out do conteúdo
                    const opacity = 1 - (scrollY / (heroHeight * 0.6));
                    if (heroContent) {
                        heroContent.style.opacity = Math.max(0, opacity);
                        heroContent.style.transform = `translateY(${scrollY * 0.2}px)`;
                    }
                }
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ========================================
   3D TILT EFFECT
======================================== */
function initTiltEffect() {
    const cards = document.querySelectorAll('.oferta-card, .feature-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            // Atualizar variáveis CSS para o efeito de luz
            const percentX = (x / rect.width) * 100;
            const percentY = (y / rect.height) * 100;
            
            card.style.setProperty('--rotate-x', `${rotateX}deg`);
            card.style.setProperty('--rotate-y', `${rotateY}deg`);
            card.style.setProperty('--mouse-x', `${percentX}%`);
            card.style.setProperty('--mouse-y', `${percentY}%`);
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rotate-x', '0deg');
            card.style.setProperty('--rotate-y', '0deg');
        });
    });
}

/* ========================================
   REVEAL ANIMATIONS (Scroll-triggered)
======================================== */
function initRevealAnimations() {
    // Adicionar classes de reveal aos elementos
    const sectionsToReveal = [
        { selector: '.section-header', class: 'reveal' },
        { selector: '.oferta-card', class: 'reveal', stagger: true },
        { selector: '.feature-card', class: 'reveal', stagger: true },
        { selector: '.beneficios-text', class: 'reveal-left' },
        { selector: '.beneficios-visual', class: 'reveal-right' },
        { selector: '.beneficios-list li', class: 'reveal', stagger: true },
        { selector: '.form-info', class: 'reveal-left' },
        { selector: '.form-container', class: 'reveal-right' },
        { selector: '.trust-item', class: 'reveal', stagger: true }
    ];
    
    sectionsToReveal.forEach(item => {
        const elements = document.querySelectorAll(item.selector);
        elements.forEach((el, index) => {
            if (!el.classList.contains('reveal') && 
                !el.classList.contains('reveal-left') && 
                !el.classList.contains('reveal-right')) {
                el.classList.add(item.class);
                if (item.stagger) {
                    el.classList.add(`stagger-${Math.min(index + 1, 6)}`);
                }
            }
        });
    });
    
    // Intersection Observer para ativar animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });
}

/* ========================================
   GALLERY FUNCTIONALITY
======================================== */
function initGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    const captionTitle = document.getElementById('captionTitle');
    const captionDesc = document.getElementById('captionDesc');
    
    if (!mainImage) return;
    
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            // Remove active de todos
            thumbnails.forEach(t => t.classList.remove('active'));
            // Adiciona active no clicado
            thumb.classList.add('active');
            
            // Atualiza imagem principal com animação
            const title = thumb.dataset.title;
            const desc = thumb.dataset.desc;
            const fullImg = thumb.dataset.full;
            
            // Fade out
            mainImage.style.opacity = '0';
            mainImage.style.transform = 'scale(1.02)';
            
            setTimeout(() => {
                // Atualiza
                mainImage.src = fullImg;
                mainImage.alt = title;
                captionTitle.textContent = title;
                captionDesc.textContent = desc;
                
                // Fade in
                mainImage.style.opacity = '1';
                mainImage.style.transform = 'scale(1)';
            }, 200);
            
            window.currentGalleryIndex = index;
        });
    });
    
    window.currentGalleryIndex = 0;
}

/* ========================================
   LIGHTBOX FUNCTIONALITY
======================================== */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxCurrent = document.getElementById('lightboxCurrent');
    const lightboxTotal = document.getElementById('lightboxTotal');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const expandBtn = document.getElementById('expandBtn');
    const mainImageContainer = document.getElementById('mainImageContainer');
    
    if (!lightbox) return;
    
    const thumbnails = document.querySelectorAll('.thumbnail');
    const totalImages = thumbnails.length;
    lightboxTotal.textContent = totalImages;
    
    if (expandBtn) {
        expandBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox();
        });
    }
    
    if (mainImageContainer) {
        mainImageContainer.addEventListener('click', (e) => {
            if (!e.target.closest('.expand-btn')) {
                openLightbox();
            }
        });
    }
    
    function openLightbox() {
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateLightboxContent(window.currentGalleryIndex || 0);
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function updateLightboxContent(index) {
        const thumb = thumbnails[index];
        const title = thumb.dataset.title;
        const desc = thumb.dataset.desc;
        const fullImg = thumb.dataset.full;
        
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        lightboxCurrent.textContent = index + 1;
        
        lightboxImage.innerHTML = `<img src="${fullImg}" alt="${title}">`;
        
        window.currentGalleryIndex = index;
    }
    
    function nextImage() {
        const newIndex = (window.currentGalleryIndex + 1) % totalImages;
        updateLightboxContent(newIndex);
        thumbnails.forEach(t => t.classList.remove('active'));
        thumbnails[newIndex].classList.add('active');
        updateMainImage(newIndex);
    }
    
    function prevImage() {
        const newIndex = (window.currentGalleryIndex - 1 + totalImages) % totalImages;
        updateLightboxContent(newIndex);
        thumbnails.forEach(t => t.classList.remove('active'));
        thumbnails[newIndex].classList.add('active');
        updateMainImage(newIndex);
    }
    
    function updateMainImage(index) {
        const thumb = thumbnails[index];
        const mainImage = document.getElementById('mainImage');
        const captionTitle = document.getElementById('captionTitle');
        const captionDesc = document.getElementById('captionDesc');
        
        if (mainImage) {
            mainImage.src = thumb.dataset.full;
            mainImage.alt = thumb.dataset.title;
            captionTitle.textContent = thumb.dataset.title;
            captionDesc.textContent = thumb.dataset.desc;
        }
    }
    
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', nextImage);
    prevBtn.addEventListener('click', prevImage);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
            case 'ArrowRight':
                nextImage();
                break;
        }
    });
}

/* ========================================
   MOBILE MENU
======================================== */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });
        
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                menuBtn.classList.remove('active');
            });
        });
    }
}

/* ========================================
   COUNTDOWN TIMER
======================================== */
function initCountdown() {
    // Data final: 29 de Novembro 2025, 23:59:59
    const endDate = new Date('2025-11-29T23:59:59').getTime();
    
    const countdown = setInterval(function() {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('countdown').innerHTML = '<span class="expired">Promoção encerrada</span>';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

/* ========================================
   FORM VALIDATION & SUBMISSION
======================================== */
function initFormValidation() {
    const form = document.getElementById('leadForm');
    if (!form) return;
    
    const submitBtn = form.querySelector('.btn-submit');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateForm(form)) {
            return;
        }
        
        const formData = {
            nome: form.nome.value.trim(),
            email: form.email.value.trim(),
            telefone: form.telefone.value.trim(),
            cidade: form.cidade.value.trim(),
            estado: form.estado.value,
            versao: form.versao.value,
            interesse: form.interesse.value,
            aceite: form.aceite.checked,
            dataEnvio: new Date().toISOString(),
            origem: 'landing-black-friday-enhanced'
        };
        
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            await sendToCRM(formData);
            const protocol = generateProtocol();
            showSuccess(protocol);
        } catch (error) {
            console.error('Erro ao enviar:', error);
            showError('Ocorreu um erro ao enviar. Por favor, tente novamente.');
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    form.querySelectorAll('.error-message').forEach(el => el.remove());
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'Este campo é obrigatório');
            isValid = false;
        } else if (field.type === 'email' && !isValidEmail(field.value)) {
            showFieldError(field, 'Digite um e-mail válido');
            isValid = false;
        } else if (field.id === 'telefone' && !isValidPhone(field.value)) {
            showFieldError(field, 'Digite um telefone válido');
            isValid = false;
        } else if (field.type === 'checkbox' && !field.checked) {
            showFieldError(field.parentElement, 'Você precisa aceitar os termos');
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    const errorDiv = document.createElement('span');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #ff4444; font-size: 12px; margin-top: 4px;';
    field.parentElement.appendChild(errorDiv);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10 && cleaned.length <= 11;
}

/* ========================================
   CRM INTEGRATION
======================================== */
async function sendToCRM(data) {
    console.log('📤 Enviando lead:', data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const leads = JSON.parse(localStorage.getItem('toyota_leads') || '[]');
    leads.push(data);
    localStorage.setItem('toyota_leads', JSON.stringify(leads));
    
    return { success: true, id: Date.now() };
}

function generateProtocol() {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 900000) + 100000;
    return `BF${year}-${random}`;
}

function showSuccess(protocol) {
    const form = document.getElementById('leadForm');
    const success = document.getElementById('formSuccess');
    
    form.style.display = 'none';
    success.style.display = 'block';
    document.getElementById('protocolNumber').textContent = protocol;
    
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showError(message) {
    const form = document.getElementById('leadForm');
    const existingError = form.querySelector('.form-error-global');
    
    if (existingError) {
        existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error-global';
    errorDiv.style.cssText = `
        background: rgba(255, 68, 68, 0.1);
        border: 1px solid #ff4444;
        color: #ff4444;
        padding: 16px;
        margin-bottom: 16px;
        text-align: center;
        font-size: 14px;
    `;
    errorDiv.textContent = message;
    form.insertBefore(errorDiv, form.firstChild);
}

/* ========================================
   PHONE MASK
======================================== */
function initPhoneMask() {
    const phoneInput = document.getElementById('telefone');
    if (!phoneInput) return;
    
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        
        if (value.length > 0) {
            value = '(' + value;
        }
        if (value.length > 3) {
            value = value.slice(0, 3) + ') ' + value.slice(3);
        }
        if (value.length > 10) {
            value = value.slice(0, 10) + '-' + value.slice(10);
        }
        
        e.target.value = value;
    });
}

/* ========================================
   HEADER SCROLL EFFECT
======================================== */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ========================================
   SMOOTH SCROLL
======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ========================================
   SCROLL ANIMATIONS (Legacy support)
======================================== */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.oferta-card, .feature-card, .beneficios-list li').forEach(el => {
        observer.observe(el);
    });
}

/* ========================================
   UTILITY & DEBUG
======================================== */
window.ToyotaLeads = {
    getAll: () => JSON.parse(localStorage.getItem('toyota_leads') || '[]'),
    clear: () => localStorage.removeItem('toyota_leads'),
    count: () => JSON.parse(localStorage.getItem('toyota_leads') || '[]').length,
    export: () => {
        const leads = JSON.parse(localStorage.getItem('toyota_leads') || '[]');
        const blob = new Blob([JSON.stringify(leads, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'toyota_leads_export.json';
        a.click();
    }
};

console.log('💡 Comandos disponíveis:');
console.log('   ToyotaLeads.getAll() - Ver todos os leads');
console.log('   ToyotaLeads.count() - Contar leads');
console.log('   ToyotaLeads.export() - Exportar leads');