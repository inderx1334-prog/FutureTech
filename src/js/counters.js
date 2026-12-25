const buttons = document.querySelectorAll('.mini-button, .insights__mini-button');

// случайное целое число от 1 до max
const random = (max) => Math.floor(Math.random() * max) + 1;

buttons.forEach((button) => {
    const textNode = button.lastChild; // текст после иконки
    const text = textNode.textContent.trim();
    const isThousands = text.endsWith('k');
    let value = parseFloat(text) * (isThousands ? 1000 : 1);

    setInterval(() => {
        // тысячи растут на 100–300, маленькие числа на 1–3
        value += isThousands ? random(3) * 100 : random(3);
        value = Math.round(value);

        textNode.textContent = isThousands
            ? `${Number((value / 1000).toFixed(1))}k`
            : String(value);
    }, 1000); // 15 000 мс = 15 секунд
});
