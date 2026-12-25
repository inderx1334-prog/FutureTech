const header = document.querySelector('.header');
const burger = header.querySelector('.header__burger');
const menu = header.querySelector('.header__menu');

function setMenu(isOpen) {
    menu.classList.toggle('header__menu_open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
}

// открыть / закрыть по клику на бургер
burger.addEventListener('click', () => {
    setMenu(!menu.classList.contains('header__menu_open'));
});

// закрыть после клика по ссылке
menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
});

// закрыть по клику вне хедера
document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setMenu(false);
});

// закрыть по Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});

// жёлтая кнопка Contact Us внутри мобильного меню
const contactButton = document.createElement('a');
contactButton.href = 'contact.html';
contactButton.textContent = 'Contact Us';
contactButton.className = 'header__menu-contact';
menu.append(contactButton);

