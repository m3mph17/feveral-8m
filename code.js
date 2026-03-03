document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const greetingCard = document.getElementById('greetingCard');
    const openBtn = document.getElementById('openBtn');

    const surpriseBtn = document.getElementById('surpriseBtn');
    const hiddenMessage = document.getElementById('hiddenMessage');

    let heartInterval = null;
    let complimentInterval = null;
    let isAnimating = false; 

    const compliments = [
        "Прекрасная",
        "Умничка",
        "Красивая",
        "Нежная",
        "Любимая",
        "Очаровательная",
        "Солнышко",
        "Радость моя",
        "Малышка",
        "Красотка",
        "В вечном прайме",
        "Крутышка",
        "Мечта",
        "Ангел",
        "Удивительная",
        "Лучшая",
        "Котик",
        "Уникальная",
        "Обворожительная",
        "Интересная"
    ];

    openBtn.addEventListener('click', () => {
        welcomeScreen.classList.add('hidden');   
        greetingCard.classList.remove('hidden'); 
    });

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 1.1 + 's';
        const size = 1.5 + Math.random() * 1.5;
        heart.style.fontSize = size + 'rem';
        if (Math.random() > 0.5) {
            heart.style.color = '#ffb3c6';
        } else {
            heart.style.color = '#ff8da1';
        }
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000 + (parseFloat(heart.style.animationDelay) || 0) * 1000);
    }

    function createCompliment() {
        const compliment = document.createElement('div');
        compliment.classList.add('compliment');
        const randomIndex = Math.floor(Math.random() * compliments.length);
        compliment.textContent = compliments[randomIndex];
        compliment.style.left = Math.random() * 100 + '%';
        compliment.style.animationDelay = Math.random() + 's';
        const size = 1.2 + Math.random() * 0.8;
        compliment.style.fontSize = size + 'rem';
        const colors = ['#8a4f5e', '#a65a6e', '#b3667c', '#7a3f4c'];
        compliment.style.color = colors[Math.floor(Math.random() * colors.length)];
        const bgOpacity = 0.6 + Math.random();
        compliment.style.background = `rgba(255, 240, 245, ${bgOpacity})`;

        document.body.appendChild(compliment);

        setTimeout(() => {
            compliment.remove();
        }, 5000 + (parseFloat(compliment.style.animationDelay) || 0) * 1000);
    }

    // Функция для запуска непрерывной генерации сердечек
    function startContinuousHearts() {
        if (heartInterval) clearInterval(heartInterval);
        heartInterval = setInterval(createHeart, 300);
    }

    function startContinuousCompliments() {
        if (complimentInterval) clearInterval(complimentInterval);
        complimentInterval = setInterval(createCompliment, 400); 
    }

    function stopAnimation() {
        if (heartInterval) {
            clearInterval(heartInterval);
            heartInterval = null;
        }
        if (complimentInterval) {
            clearInterval(complimentInterval);
            complimentInterval = null;
        }
        isAnimating = false;
    }

    function toggleSurprise() {
        if (!isAnimating) {
            if (!hiddenMessage.classList.contains('show')) {
                hiddenMessage.classList.add('show');
            }

            startContinuousHearts();
            startContinuousCompliments();
            isAnimating = true;
        } else {
            stopAnimation();
        }
    }

    surpriseBtn.addEventListener('click', toggleSurprise);
});