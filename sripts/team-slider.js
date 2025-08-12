document.addEventListener('DOMContentLoaded', function() {
    // Отримуємо елементи слайдера
    const sliderTrack = document.querySelector('.slider-track');
    const slides = document.querySelectorAll('.slide-set');
    const prevButton = document.querySelector('.previous');
    const nextButton = document.querySelector('.next');
    const dots = document.querySelectorAll('.dot');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    let isAnimating = false; // Прапорець для відстеження стану анімації
    
    // Додаємо необхідні стилі для анімації
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        .slide-set {
  
            width: 100%;
            opacity: 0;
            display: none;
            transition: opacity 0.5s ease;
        }
        
        .slide-set.active {
            display: flex;
            opacity: 1;
            animation: fadeIn 0.5s ease forwards;
        }
        
        .slide-set.previous {
            display: flex;
            animation: fadeOut 0.5s ease forwards;
        }
    `;
    document.head.appendChild(style);
    
    // Функція для оновлення стану слайдера
    function updateSlider(direction) {
        if (isAnimating) return; // Запобігаємо множинним кліками під час анімації
        isAnimating = true;
        
        // Позначаємо поточний слайд як такий, що виходить
        slides[currentSlide].classList.add('previous');
        slides[currentSlide].classList.remove('active');
        
        // Оновлюємо індекс поточного слайда
        if (direction === 'next') {
            currentSlide = (currentSlide + 1) % slideCount;
        } else if (direction === 'prev') {
            currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        }
        
        // Оновлюємо активний дот
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // Показуємо новий поточний слайд з анімацією
        setTimeout(() => {
            slides.forEach((slide, index) => {
                if (index !== currentSlide) {
                    slide.classList.remove('active', 'previous');
                    slide.style.display = 'none';
                }
            });
            
            slides[currentSlide].style.display = 'flex';
            slides[currentSlide].classList.add('active');
            
            setTimeout(() => {
                isAnimating = false; // Знімаємо прапорець анімації
            }, 500); // Час рівний тривалості анімації
        }, 500); // Даємо час для завершення попередньої анімації
    }
    
    // Обробник для кнопки "Назад"
    prevButton.addEventListener('click', function() {
        updateSlider('prev');
    });
    
    // Обробник для кнопки "Далі"
    nextButton.addEventListener('click', function() {
        updateSlider('next');
    });
    
    // Додаємо обробники подій для точок навігації
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            if (index !== currentSlide && !isAnimating) {
                // Запам'ятовуємо поточний слайд
                const prevSlide = currentSlide;
                
                // Встановлюємо новий поточний слайд
                currentSlide = index;
                
                // Анімуємо перехід
                slides[prevSlide].classList.add('previous');
                slides[prevSlide].classList.remove('active');
                
                isAnimating = true;
                
                // Оновлюємо активний дот
                dots.forEach((d, i) => {
                    d.classList.toggle('active', i === currentSlide);
                });
                
                setTimeout(() => {
                    slides.forEach((slide, i) => {
                        if (i !== currentSlide) {
                            slide.classList.remove('active', 'previous');
                            slide.style.display = 'none';
                        }
                    });
                    
                    slides[currentSlide].style.display = 'flex';
                    slides[currentSlide].classList.add('active');
                    
                    setTimeout(() => {
                        isAnimating = false;
                    }, 500);
                }, 500);
            }
        });
    });
    
    // Ініціалізуємо слайдер - встановлюємо початковий стан
    slides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add('active');
            slide.style.display = 'flex';
        } else {
            slide.style.display = 'none';
        }
    });
    
    // Встановлюємо активний дот
    dots[currentSlide].classList.add('active');
});