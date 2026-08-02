document.querySelector('.buttons').addEventListener('click', pressButton)

function pressButton(e) {
    if (e.target.tagName == 'BUTTON') {
        document.querySelectorAll('button').forEach((button) => button.textContent = 'Нажми меня');
        e.target.textContent = 'Нажата'
        const counter = document.querySelector('.counter');
        counter.innerText = Number(counter.innerText) + 1
    }
}