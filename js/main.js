/**
 * Main JavaScript file for WebDevCourse
 */

document.addEventListener('DOMContentLoaded', function() {
    // Variables
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const searchBtn = document.getElementById('search-btn');
    const closeSearchBtn = document.getElementById('close-search');
    const searchOverlay = document.getElementById('search-overlay');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const themeToggle = document.getElementById('theme-toggle');
    const backToTop = document.getElementById('back-to-top');
    
    // Inicializar tema
    initTheme();
    
    // Event Listeners
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', openSearch);
    }
    
    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', closeSearch);
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Scroll Events
    window.addEventListener('scroll', function() {
        handleHeaderScroll();
        handleBackToTopVisibility();
    });
    
    if (backToTop) {
        backToTop.addEventListener('click', scrollToTop);
    }
    
    // Inicializar botones de copiar código
    initCopyButtons();
    
    // Inicializar testimonios
    initTestimonials();
    
    /**
     * Funciones
     */
    
    // Toggle Menu
    function toggleMenu() {
        menuToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    }
    
    // Open Search
    function openSearch() {
        searchOverlay.classList.remove('hidden');
        searchInput.focus();
        document.body.style.overflow = 'hidden';
    }
    
    // Close Search
    function closeSearch() {
        searchOverlay.classList.add('hidden');
        searchInput.value = '';
        searchResults.innerHTML = '';
        document.body.style.overflow = '';
    }
    
    // Handle Search
    function handleSearch() {
        const query = searchInput.value.trim().toLowerCase();
        
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }
        
        // Simulación de búsqueda (en un caso real, esto buscaría en el contenido del sitio)
        const results = [
            { title: 'Introducción a HTML', url: 'html.html#introduccion', excerpt: 'Aprende qué es HTML, su evolución y cómo funciona en la web.' },
            { title: 'Selectores CSS', url: 'css.html#selectores', excerpt: 'Aprende a seleccionar elementos HTML y aplicar estilos con propiedades CSS.' },
            { title: 'Manipulación del DOM', url: 'javascript.html#dom', excerpt: 'Aprende a interactuar con el HTML y CSS desde JavaScript.' }
        ].filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.excerpt.toLowerCase().includes(query)
        );
        
        if (results.length > 0) {
            searchResults.innerHTML = results.map(result => `
                <div class="search-result">
                    <h3><a href="${result.url}">${result.title}</a></h3>
                    <p>${result.excerpt}</p>
                </div>
            `).join('');
        } else {
            searchResults.innerHTML = '<p>No se encontraron resultados para tu búsqueda.</p>';
        }
    }
    
    // Toggle Theme
    function toggleTheme() {
        const isDarkTheme = document.body.classList.toggle('dark-theme');
        localStorage.setItem('darkTheme', isDarkTheme);
        
        // Actualizar icono
        if (isDarkTheme) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
    
    // Initialize Theme
    function initTheme() {
        const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
        const storedTheme = localStorage.getItem('darkTheme');
        
        if (storedTheme === 'true' || (storedTheme === null && prefersDarkScheme.matches)) {
            document.body.classList.add('dark-theme');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        }
    }
    
    // Handle Header Scroll
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Handle Back To Top Visibility
    function handleBackToTopVisibility() {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    
    // Scroll To Top
    function scrollToTop(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Initialize Copy Buttons
    function initCopyButtons() {
        const copyButtons = document.querySelectorAll('.copy-btn');
        
        copyButtons.forEach(button => {
            button.addEventListener('click', function() {
                const codeBlock = this.closest('.code-block').querySelector('code');
                const textToCopy = codeBlock.textContent;
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // Cambiar icono temporalmente
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i>';
                    
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                    }, 2000);
                }).catch(err => {
                    console.error('Error al copiar el texto: ', err);
                });
            });
        });
    }
    
    // Initialize Testimonials
    function initTestimonials() {
        const testimonials = document.querySelectorAll('.testimonial');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.getElementById('prev-testimonial');
        const nextBtn = document.getElementById('next-testimonial');
        
        if (!testimonials.length || !dots.length) return;
        
        let currentIndex = 0;
        
        // Mostrar solo el testimonio actual
        function showTestimonial(index) {
            testimonials.forEach((testimonial, i) => {
                testimonial.style.display = i === index ? 'block' : 'none';
            });
            
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }
        
        // Inicializar
        showTestimonial(currentIndex);
        
        // Event listeners para los botones
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
                showTestimonial(currentIndex);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % testimonials.length;
                showTestimonial(currentIndex);
            });
        }
        
        // Event listeners para los dots
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                currentIndex = i;
                showTestimonial(currentIndex);
            });
        });
        
        // Auto-rotación
        setInterval(() => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(currentIndex);
        }, 5000);
    }
});

