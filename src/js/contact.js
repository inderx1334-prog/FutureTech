document.querySelectorAll('.FAQs__item').forEach((item) => {
  const header = item.querySelector('.FAQs__titlesbutton');
  const button = item.querySelector('.FAQs__plus-button');
  const text = item.querySelector('.FAQs__text');
  const icon = button.querySelector('use');

  // переносим текст под заголовок, если он оказался внутри шапки
  item.append(text);

  button.addEventListener('click', () => {
    const isHidden = text.classList.toggle('FAQs__text--hide');

    header.classList.toggle('FAQs__titlesbutton--close', isHidden);
    button.classList.toggle('FAQs__plus-button-open', !isHidden);
    button.classList.toggle('FAQs__plus-button-close', isHidden);
    icon.setAttribute('href', `assets/icons.svg#${isHidden ? 'plus' : 'minus'}`);
  });
});