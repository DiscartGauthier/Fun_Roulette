import gameState from "./entities.js";

export function updateSelectedBetsList() {
    const list = document.getElementById('selectedBetsList');
    list.innerHTML = '';

    gameState.colorBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.color} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.parityBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.parity} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.splitBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.split} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.thirdBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.third} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.colBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.col} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.selectedNumbers.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.number} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.doubleBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.number1}-${bet.number2} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.tripleBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.number1}->${bet.number3} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.quadBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.number1}->${bet.number4} : $${bet.amount}`;
        list.appendChild(li);
    });

    gameState.sixBets.forEach(bet => {
        const li = document.createElement('li');
        li.textContent = `${bet.number1}->${bet.number6} : $${bet.amount}`;
        list.appendChild(li);
    });
}