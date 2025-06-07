/**
 * JavaScript file for modules functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Variables
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const lessonHeaders = document.querySelectorAll('.lesson-header');
    const resetProgressBtn = document.getElementById('reset-progress');
    
    // Event Listeners
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
    
    lessonHeaders.forEach(header => {
        header.addEventListener('click', toggleLesson);
    });
    
    if (resetProgressBtn) {
        resetProgressBtn.addEventListener('click', resetProgress);
    }
    
    // Inicializar progreso del curso
    initProgress();
    
    /**
     * Funciones
     */
    
    // Switch Tab
    function switchTab(tabId) {
        // Actualizar botones
        tabButtons.forEach(button => {
            button.classList.toggle('active', button.getAttribute('data-tab') === tabId);
        });
        
        // Actualizar contenido
        tabContents.forEach(content => {
            content.classList.toggle('active', content.id === tabId);
        });
    }
    
    // Toggle Lesson
    function toggleLesson() {
        const lessonContent = this.nextElementSibling;
        const isExpanded = lessonContent.style.maxHeight;
        
        // Cerrar todas las lecciones
        document.querySelectorAll('.lesson-content').forEach(content => {
            content.style.maxHeight = null;
        });
        
        // Abrir la lección actual si no estaba abierta
        if (!isExpanded) {
            lessonContent.style.maxHeight = lessonContent.scrollHeight + 'px';
        }
    }
    
    // Initialize Progress
    function initProgress() {
        // Obtener progreso guardado
        const savedProgress = JSON.parse(localStorage.getItem('courseProgress')) || {
            html: [],
            css: [],
            javascript: [],
            completed: 0,
            total: 20
        };
        
        updateProgressUI(savedProgress);
        
        // Añadir event listeners para marcar lecciones como completadas
        const lessonButtons = document.querySelectorAll('.lesson-content .btn');
        
        lessonButtons.forEach(button => {
            const lessonUrl = button.getAttribute('href');
            const module = lessonUrl.split('.')[0];
            const section = lessonUrl.split('#')[1];
            const lessonId = `${module}-${section}`;
            
            // Marcar botones de lecciones completadas
            if (savedProgress[module] && savedProgress[module].includes(section)) {
                button.classList.add('completed');
                button.innerHTML = '<i class="fas fa-check"></i> Completado';
            }
            
            button.addEventListener('click', function(e) {
                // No prevenir la navegación, solo registrar el progreso
                const isCompleted = savedProgress[module] && savedProgress[module].includes(section);
                
                if (!isCompleted) {
                    // Añadir a lecciones completadas
                    if (!savedProgress[module]) {
                        savedProgress[module] = [];
                    }
                    savedProgress[module].push(section);
                    savedProgress.completed++;
                    
                    // Guardar progreso
                    localStorage.setItem('courseProgress', JSON.stringify(savedProgress));
                    
                    // Actualizar UI
                    updateProgressUI(savedProgress);
                }
            });
        });
    }
    
    // Update Progress UI
    function updateProgressUI(progress) {
        const progressBar = document.querySelector('.progress-container .progress');
        const progressPercentage = document.querySelector('.progress-percentage');
        const progressDetails = document.querySelector('.progress-details');
        
        if (!progressBar || !progressPercentage || !progressDetails) return;
        
        // Calcular porcentaje
        const percentage = Math.round((progress.completed / progress.total) * 100);
        
        // Actualizar barra de progreso principal
        progressBar.style.width = `${percentage}%`;
        progressPercentage.textContent = `${percentage}%`;
        progressDetails.textContent = `${progress.completed} de ${progress.total} lecciones completadas`;
        
        // Actualizar progreso de módulos
        updateModuleProgress('html', progress.html ? progress.html.length : 0, 5);
        updateModuleProgress('css', progress.css ? progress.css.length : 0, 7);
        updateModuleProgress('javascript', progress.javascript ? progress.javascript.length : 0, 8);
    }
    
    // Update Module Progress
    function updateModuleProgress(module, completed, total) {
        const moduleProgressBar = document.querySelector(`.progress-module .${module}-icon`).closest('.progress-module').querySelector('.progress');
        const moduleProgressText = document.querySelector(`.progress-module .${module}-icon`).closest('.progress-module').querySelector('span');
        
        if (!moduleProgressBar || !moduleProgressText) return;
        
        const percentage = Math.round((completed / total) * 100);
        moduleProgressBar.style.width = `${percentage}%`;
        moduleProgressText.textContent = `${module.toUpperCase()}: ${completed}/${total} lecciones`;
    }
    
    // Reset Progress
    function resetProgress() {
        if (confirm('¿Estás seguro de que deseas reiniciar tu progreso? Esta acción no se puede deshacer.')) {
            localStorage.removeItem('courseProgress');
            
            // Reiniciar UI
            const defaultProgress = {
                html: [],
                css: [],
                javascript: [],
                completed: 0,
                total: 20
            };
            
            updateProgressUI(defaultProgress);
            
            // Reiniciar botones de lecciones
            document.querySelectorAll('.lesson-content .btn.completed').forEach(button => {
                button.classList.remove('completed');
                button.textContent = 'Ver lección';
            });
            
            // Mostrar notificación
            showNotification('Tu progreso ha sido reiniciado correctamente.', true);
        }
    }
    
    // Show Notification
    function showNotification(message, isSuccess) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification ${isSuccess ? 'success' : 'error'}`;
        notification.textContent = message;
        
        // Añadir al DOM
        document.querySelector('.course-progress .container').prepend(notification);
        
        // Eliminar después de 3 segundos
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
});

