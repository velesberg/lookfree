// ===================================
// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initScrollToTop();
    initTextEffects();
});

// ===================================
// АНИМАЦИЯ ПОЯВЛЕНИЯ ТЕКСТА ПРИ ПРОКРУТКЕ
// ===================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Добавляем эффект для параграфов с задержкой
                if (entry.target.tagName === 'P') {
                    const paragraphs = entry.target.parentElement.querySelectorAll('p');
                    const index = Array.from(paragraphs).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    // Наблюдаем за всеми важными элементами
    const animatedElements = document.querySelectorAll(
        '.declaration-content p, ' +
        '.declaration-content h2, ' +
        '.declaration-content h3, ' +
        '.declaration-content ul, ' +
        '.declaration-content ol, ' +
        '.declaration-content blockquote, ' +
        '.declaration-notice'
    );

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// КНОПКА "НАВЕРХ"
// ===================================

function initScrollToTop() {
    // Проверяем, существует ли уже кнопка
    let scrollBtn = document.querySelector('.scroll-to-top');
    
    if (!scrollBtn) {
        // Создаем кнопку
        scrollBtn = document.createElement('div');
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.innerHTML = '↑';
        scrollBtn.setAttribute('aria-label', 'Наверх');
        document.body.appendChild(scrollBtn);
    }

    // Показываем/скрываем при прокрутке
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    // Плавная прокрутка наверх при клике
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// ЭФФЕКТ ПЕЧАТНОЙ МАШИНКИ ДЛЯ ЗАГОЛОВКОВ
// ===================================

function initTextEffects() {
    const mainTitle = document.querySelector('.declaration-header h1');
    if (mainTitle && !mainTitle.classList.contains('typed')) {
        const text = mainTitle.textContent;
        mainTitle.textContent = '';
        mainTitle.classList.add('typed');
        
        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                mainTitle.textContent += text[index];
                index++;
            } else {
                clearInterval(typeInterval);
                // Добавляем пульсацию после завершения
                mainTitle.style.animation = 'goldPulse 4s ease-in-out infinite';
            }
        }, 50);
    }
}

// ===================================
// АНИМАЦИЯ ПУЛЬСАЦИИ ДЛЯ ЗОЛОТЫХ ЭЛЕМЕНТОВ
// ===================================

// CSS анимация определена в стилях
const style = document.createElement('style');
style.textContent = `
    @keyframes goldPulse {
        0%, 100% {
            text-shadow: 
                1px 1px 3px rgba(0, 0, 0, 0.5),
                0 0 20px rgba(191, 149, 63, 0.3);
        }
        50% {
            text-shadow: 
                1px 1px 3px rgba(0, 0, 0, 0.5),
                0 0 40px rgba(191, 149, 63, 0.5);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .is-visible {
        animation: fadeInUp 1s ease-out;
    }
`;

// Добавляем стили только если их еще нет
if (!document.querySelector('style[data-animations]')) {
    style.setAttribute('data-animations', 'true');
    document.head.appendChild(style);
}

// ===================================
// АДАПТИВНАЯ ВЫСОТА HEADER
// ===================================

window.addEventListener('resize', () => {
    const header = document.querySelector('body > header');
    if (header) {
        // Убираем sticky при мобильной ширине
        if (window.innerWidth < 768) {
            header.style.position = 'relative';
        }
    }
});