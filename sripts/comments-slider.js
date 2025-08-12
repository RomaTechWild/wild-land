document.addEventListener('DOMContentLoaded', function() {
    // Отримуємо необхідні елементи
    const track = document.querySelector('.slider-comments-track');
    const slideSet = document.querySelector('.slide-comments-set');
    const commentMembers = document.querySelectorAll('.comments-member');
    const prevButton = document.querySelector('.previous-mark');
    const nextButton = document.querySelector('.next-mark');
    const dots = document.querySelectorAll('.dot-comments');
    
    // Функція для отримання розміру вьюпорту у vw
    function vw(value) {
        const viewportWidth = window.innerWidth;
        return (value * viewportWidth) / 100;
    }
    
    // Початкові змінні
    let currentPosition = 0;
    let memberGap; // Значення gap між елементами у vw
    let memberWidth; // Ширина елемента у vw
    let memberTotalWidth; // Загальна ширина елемента з відступом у vw
    const totalMembers = commentMembers.length;
    let visibleMembers;
    let maxPosition;
    
    // Функція для оновлення розмірів на основі vw
    function updateSizes() {
        // Отримуємо поточне значення gap з CSS (3.9vw згідно з вашим CSS)
        memberGap = 3.9;
        
        // Отримуємо поточну ширину елемента у vw
        // Використовуємо getBoundingClientRect для отримання реальних розмірів
        const firstMemberRect = commentMembers[0].getBoundingClientRect();
        memberWidth = (firstMemberRect.width / window.innerWidth) * 100;
        
        // Загальна ширина елемента з відступом у vw
        memberTotalWidth = memberWidth + memberGap;
        
        // Кількість видимих елементів
        const trackWidth = (track.getBoundingClientRect().width / window.innerWidth) * 100;
        visibleMembers = Math.floor(trackWidth / memberTotalWidth);
        
        // Максимальна позиція для слайдера
        maxPosition = totalMembers - visibleMembers;
        
        // Якщо maxPosition стає від'ємним, встановлюємо його на 0
        maxPosition = Math.max(0, maxPosition);
    }
    
    // Функція для оновлення активної точки
    function updateActiveDot() {
        // Обчислюємо, яка точка має бути активною на основі поточної позиції
        const activeDotIndex = Math.floor(currentPosition / (totalMembers / dots.length));
        
        // Знімаємо клас active з усіх точок
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Додаємо клас active до відповідної точки
        if (dots[activeDotIndex]) {
            dots[activeDotIndex].classList.add('active');
        }
    }
    
    // Функція для переміщення слайдера
    function moveSlider(direction) {
        if (direction === 'prev' && currentPosition > 0) {
            currentPosition--;
        } else if (direction === 'next' && currentPosition < maxPosition) {
            currentPosition++;
        }
        
        // Переміщуємо слайд-сет на відповідну відстань
        const translateValue = currentPosition * memberTotalWidth;
        slideSet.style.transform = `translateX(-${translateValue}vw)`;
        updateActiveDot();
    }
    
    // Ініціалізація розмірів
    updateSizes();
    
    // Додаємо CSS для плавного переміщення
    slideSet.style.transition = 'transform 0.5s ease';
    slideSet.style.display = 'flex';
    slideSet.style.width = 'max-content'; // Щоб елементи розташувались в ряд
    
    // Додаємо обробники подій для кнопок
    prevButton.addEventListener('click', function() {
        moveSlider('prev');
    });
    
    nextButton.addEventListener('click', function() {
        moveSlider('next');
    });
    
    // Додаємо обробники для точок
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            // Обчислюємо позицію на основі індексу точки
            const newPosition = Math.floor((index * totalMembers) / dots.length);
            currentPosition = Math.min(newPosition, maxPosition);
            const translateValue = currentPosition * memberTotalWidth;
            slideSet.style.transform = `translateX(-${translateValue}vw)`;
            updateActiveDot();
        });
    });
    
    // Початкове оновлення активної точки
    updateActiveDot();
    
    // Додаємо підтримку свайпів на мобільних пристроях
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    track.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    function handleSwipe() {
        // Мінімальна відстань для розпізнавання свайпу (у % від ширини екрана)
        const swipeThreshold = window.innerWidth * 0.05;
        
        if (touchStartX - touchEndX > swipeThreshold) {
            // Свайп вліво
            moveSlider('next');
        } else if (touchEndX - touchStartX > swipeThreshold) {
            // Свайп вправо
            moveSlider('prev');
        }
    }
    
    // Адаптація при зміні розміру вікна
    window.addEventListener('resize', function() {
        // Перераховуємо всі розміри при зміні розміру вікна
        updateSizes();
        
        // Корегуємо поточну позицію, якщо потрібно
        if (currentPosition > maxPosition) {
            currentPosition = maxPosition;
            const translateValue = currentPosition * memberTotalWidth;
            slideSet.style.transform = `translateX(-${translateValue}vw)`;
        }
        
        updateActiveDot();
    });
});