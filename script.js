document.addEventListener('DOMContentLoaded', () => {
    const bgMusic = document.getElementById('bg-music');
    const startOverlay = document.getElementById('start-overlay');
    const startBtn = document.getElementById('start-btn');
    const animals = document.querySelectorAll('.jungle img');

    function stopBackgroundMusic() {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }

    function playAnimalSound(animal) {
        stopBackgroundMusic();
        const sound = new Audio(`sounds/${animal}.mp3`);
        sound.play();
    }

    startBtn.addEventListener('click', () => {
        startOverlay.style.opacity = '0';
        setTimeout(() => {
            startOverlay.style.display = 'none';
        }, 500);
//Java Script element that plays background music- we didnt learn in class
        bgMusic.volume = 0.4;
        bgMusic.play().catch(() => { });

        setTimeout(() => {
            stopBackgroundMusic();
        }, 20000);
    });

    animals.forEach(img => {
        img.addEventListener('click', function () {
            const animalName = this.dataset.animal;
            playAnimalSound(animalName);
        });
    });

    document.addEventListener('keydown', function (event) {
        const key = event.key.toLowerCase();
        let animal = null;

        switch (key) {
            case "l": animal = "lion"; break;
            case "e": animal = "elephant"; break;
            case "m": animal = "monkey"; break;
            case "t": animal = "tiger"; break;
            case "s": animal = "snake"; break;
            case "p": animal = "parrot"; break;
            case "f": animal = "frog"; break;
        }

        if (animal) {
            playAnimalSound(animal);
        }
    });
});