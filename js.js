
    document.querySelectorAll('.slider__prev, .slider__next').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Слайдер: переход к следующему/предыдущему слайду (демо-режим)');
        });
    });
    document.querySelectorAll('.btn, .menu-list a, .footer__col a').forEach(link => {
        link.addEventListener('click', (e) => {
            if(link.getAttribute('href') === '#') {
                e.preventDefault();
                console.log('Демо-ссылка');
            }
        });
    });