/* Котейня — поведение страницы (прогрессивное улучшение) */
(function () {
    'use strict';

    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        const navItems = navLinks.querySelectorAll('a');

        const setMenu = (open, moveFocus) => {
            navLinks.classList.toggle('active', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');

            if (open && moveFocus && navItems[0]) {
                navItems[0].focus();
            }
        };

        menuToggle.addEventListener('click', () => {
            setMenu(!navLinks.classList.contains('active'), true);
        });

        // Закрытие меню при выборе раздела
        navItems.forEach((link) => {
            link.addEventListener('click', () => setMenu(false, false));
        });

        // Закрытие по Escape с возвратом фокуса на кнопку
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                setMenu(false, false);
                menuToggle.focus();
            }
        });

        // Закрываем мобильное меню при переходе на десктопную ширину
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (window.innerWidth > 700 && navLinks.classList.contains('active')) {
                    setMenu(false, false);
                }
            }, 150);
        }, { passive: true });
    }

    // Плавная прокрутка к якорям обеспечивается CSS:
    // scroll-behavior: smooth + scroll-padding-top на <html>.
})();
