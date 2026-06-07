 function openGift() {
            const gift = document.getElementById('giftSurprise');
            const card = document.getElementById('birthdayCard');

            // Quita la animación de flotar y desvanece el regalo
            gift.classList.remove('bounce');
            gift.classList.add('opened');

            // Muestra la tarjeta con retraso corto para mejor impacto visual
            setTimeout(() => {
                card.classList.add('show');
                // Dispara la lluvia de confeti
                createConfettiLover();
            }, 400);
        }

        // Función para generar confeti de colores aleatorios
        function createConfettiLover() {
            const colors = ['#ff2a6d', '#ffca28', '#29b6f6', '#ab47bc', '#66bb6a', '#ffffff'];
            const canvas = document.querySelector('.card');

            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                
                // Propiedades aleatorias para cada papelito de confeti
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                const randomSize = Math.random() * 8 + 6; // Tamaños entre 6px y 14px
                const duration = Math.random() * 2 + 2; // Duración de caída entre 2 y 4s
                const delay = Math.random() * 1.5;

                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '0px'; 
                confetti.style.backgroundColor = randomColor;
                confetti.style.width = randomSize + 'px';
                confetti.style.height = randomSize + 'px';
                confetti.style.animation = `confetti-fall ${duration}s linear ${delay}s infinite`;

                canvas.appendChild(confetti);
            }
        }