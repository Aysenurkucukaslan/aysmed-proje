// Sayfa yüklendiğinde çalışacak kodlar:
document.addEventListener('DOMContentLoaded', () => {

    const menuIcon = document.querySelector('.menu-icon');
    const menu = document.querySelector('.menu');

    if (menuIcon && menu) {
        menuIcon.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
    }

});
