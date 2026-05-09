function sendNumber() {

    const number = document.getElementById('numberInput').value;

    fetch('/square', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            number: number
        })
    })
    .then(response => response.json())
    .then(data => {

        document.getElementById('result').innerText =
            `Квадрат числа ${data.number} = ${data.square}`;

    })
    .catch(error => {
        console.error('Помилка:', error);
    });
}