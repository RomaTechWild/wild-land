// JavaScript - Виправлене позиціонування лінії під активними посиланнями
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    const line = document.querySelector('.line');
    const header = document.querySelector('header');
    
    // Функція для позиціонування лінії та маски під активним посиланням
    function positionUnderLink(link) {
        // Отримуємо позицію та розміри посилання
        const linkRect = link.getBoundingClientRect();
        const headerRect = header.getBoundingClientRect();
        
        // Розрахунок центральної позиції відносно вікна
        const linkCenterX = linkRect.left + linkRect.width / 2;
        
        // Розрахунок позиції у відсотках для маски
        const maskPosition = ((linkCenterX - headerRect.left) / headerRect.width) * 100;
        
        // Позиціонування лінії під посиланням - використовуючи vw замість пікселів
        const leftPositionVw = ((linkCenterX - headerRect.left) / window.innerWidth) * 100;
        line.style.left = `${leftPositionVw - 29.81}vw`;
        
        // Оновлення позиції маски
        const maskGradient = `linear-gradient(
            to right,
            black 0%,
            black calc(${maskPosition}% - .99vw),
            transparent calc(${maskPosition}% - .99vw),
            transparent calc(${maskPosition}% + .99vw),
            black calc(${maskPosition}% + .99vw),
            black 100%
        )`;
        
        header.style.setProperty('--mask-position', maskGradient);
        
        // Додавання активного класу до поточного посилання та видалення з інших
        navLinks.forEach(navLink => {
            navLink.classList.remove('active');
        });
        link.classList.add('active');
    }
    
    // Функція для ініціалізації позиції з затримкою
    function initializePosition() {
        if (navLinks.length > 0) {
            // Використовуємо requestAnimationFrame для кращого таймінгу
            requestAnimationFrame(() => {
                // Додаткова затримка для повного завантаження шрифтів
                setTimeout(() => {
                    positionUnderLink(navLinks[0]);
                }, 100);
            });
        }
    }
    
    // Додавання обробників подій кліку до всіх навігаційних посилань
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            positionUnderLink(this);
        });
    });
    
    // Ініціалізація позиції під першим посиланням
    initializePosition();
    
    // Переміщення лінії при зміні розміру вікна
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('nav a.active');
        if (activeLink) {
            requestAnimationFrame(() => {
                positionUnderLink(activeLink);
            });
        }
    });
});

// Альтернативний варіант: очікування завантаження всіх ресурсів
window.addEventListener('load', function() {
    // Цей код виконається після повного завантаження всіх ресурсів
    const navLinks = document.querySelectorAll('nav a');
    const line = document.querySelector('.line');
    
    if (navLinks.length > 0 && line) {
        // Додаткове центрування після повного завантаження
        setTimeout(() => {
            const activeLink = navLinks[0];
            if (!activeLink.classList.contains('active')) {
                // Повторне позиціонування, якщо потрібно
                const event = new Event('click');
                activeLink.dispatchEvent(event);
            }
        }, 50);
    }
});