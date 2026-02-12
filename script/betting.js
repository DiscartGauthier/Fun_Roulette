import gameState from './entities.js';
import {updateSelectedBetsList} from './SelectedBets.js';

export function placeBet(type, value = null) {
    if (type === 'number') {
        var betIndex = gameState.selectedNumbers.findIndex(item => item.number === value);
        if (betIndex !== -1) {
            gameState.balance += gameState.selectedNumbers[betIndex].amount; // Remboursement de la mise
            gameState.selectedNumbers.splice(betIndex, 1);
        } else {
            var betAmount = parseInt(document.getElementById('amount').value);
            if (betAmount <= gameState.balance) {
                gameState.selectedNumbers.push({ number: value, amount: betAmount });
                gameState.balance -= betAmount;
            } else {
                alert("Solde insuffisant.");
            }
        }
    } else if (type === 'color') {
        var colorBetIndex = gameState.colorBets.findIndex(item => item.color === value);
        if (colorBetIndex !== -1) {
            gameState.balance += gameState.colorBets[colorBetIndex].amount; // Remboursement de la mise
            gameState.colorBets.splice(colorBetIndex, 1);
        } else {
            var betAmount = parseInt(document.getElementById('amount').value);
            if (betAmount <= gameState.balance) {
                gameState.colorBets.push({ color: value, amount: betAmount });
                gameState.balance -= betAmount;
            } else {
                alert("Solde insuffisant.");
            }
        }
        updateColorSelection();
    } else if (type === 'parity') {
        var parityBetIndex = gameState.parityBets.findIndex(item => item.parity === value);
        if (parityBetIndex !== -1) {
            gameState.balance += gameState.parityBets[parityBetIndex].amount; // Remboursement de la mise
            gameState.parityBets.splice(parityBetIndex, 1);
        } else {
            var betAmount = parseInt(document.getElementById('amount').value);
            if (betAmount <= gameState.balance) {
                gameState.parityBets.push({ parity: value, amount: betAmount });
                gameState.balance -= betAmount;
            } else {
                alert("Solde insuffisant.");
            }
        }
        updateParitySelection();
    } else if (type === 'split') {
        var splitBetIndex = gameState.splitBets.findIndex(item => item.split === value);
        if (splitBetIndex !== -1) {
            gameState.balance += gameState.splitBets[splitBetIndex].amount; // Remboursement de la mise
            gameState.splitBets.splice(splitBetIndex, 1);
        } else {
            var betAmount = parseInt(document.getElementById('amount').value);
            if (betAmount <= gameState.balance) {
                gameState.splitBets.push({ split: value, amount: betAmount });
                gameState.balance -= betAmount;
            } else {
                alert("Solde insuffisant.");
            }
        }
        updateSplitSelection();
    } else if (type === 'third') {
        var thirdBetIndex = gameState.thirdBets.findIndex(item => item.third === value);
        if (thirdBetIndex !== -1) {
            gameState.balance += gameState.thirdBets[thirdBetIndex].amount; // Remboursement de la mise
            gameState.thirdBets.splice(thirdBetIndex, 1);
        } else {
            var betAmount = parseInt(document.getElementById('amount').value);
            if (betAmount <= gameState.balance) {
                gameState.thirdBets.push({ third: value, amount: betAmount });
                gameState.balance -= betAmount;
            } else {
                alert("Solde insuffisant.");
            }
        }
        updateThirdSelection();
    } else if (type === 'col') {
        var colBetIndex = gameState.colBets.findIndex(item => item.col === value);
        if (colBetIndex !== -1) {
            gameState.balance += gameState.colBets[colBetIndex].amount; // Remboursement de la mise
            gameState.colBets.splice(colBetIndex, 1);
        } else {
            var betAmount = parseInt(document.getElementById('amount').value);
            if (betAmount <= gameState.balance) {
                gameState.colBets.push({ col: value, amount: betAmount });
                gameState.balance -= betAmount;
            } else {
                alert("Solde insuffisant.");
            }
        }
        updateColSelection();
    }
    document.getElementById('balance').innerText = 'Solde : $' + gameState.balance;
    updateBettingTable();
}

export function updateColorSelection() {
    document.querySelectorAll('.color-box').forEach(box => {
        var color = box.getAttribute('data-color');
        if (gameState.colorBets.some(bet => bet.color === color)) {
            box.classList.add('selected');
        } else {
            box.classList.remove('selected');
        }
    });
}

export function updateParitySelection() {
    document.querySelectorAll('.parity-box').forEach(box => {
        var parity = box.getAttribute('data-parity');
        if (gameState.parityBets.some(bet => bet.parity === parity)) {
            box.classList.add('selected');
        } else {
            box.classList.remove('selected');
        }
    });
}

export function updateSplitSelection() {
    document.querySelectorAll('.split-box').forEach(box => {
        var split = box.getAttribute('data-split');
        if (gameState.splitBets.some(bet => bet.split === split)) {
            box.classList.add('selected');
        } else {
            box.classList.remove('selected');
        }
    });
}

export function updateThirdSelection() {
    document.querySelectorAll('.third-box').forEach(box => {
        var third = box.getAttribute('data-third');
        if (gameState.thirdBets.some(bet => bet.third === third)) {
            box.classList.add('selected');
        } else {
            box.classList.remove('selected');
        }
    });
}

export function updateColSelection() {
    document.querySelectorAll('.col-box').forEach(box => {
        var col = box.getAttribute('data-col');
        if (gameState.colBets.some(bet => bet.col === col)) {
            box.classList.add('selected');
        } else {
            box.classList.remove('selected');
        }
    });
}


// Function to update the betting table
export function updateBettingTable() {
    var table = document.querySelector('.betting-table');
    table.innerHTML = ''; // Reset the table content

    // Adding the zero cell spanning three columns
    var zeroRow = table.insertRow();
    var zeroCell = zeroRow.insertCell();
    zeroCell.textContent = '0';
    zeroCell.classList.add('num0');
    zeroCell.colSpan = 3;
    zeroCell.onclick = function() {
        placeBet('number', 0);
    };
    var zeroBet = gameState.selectedNumbers.find(item => item.number === 0);
    if (zeroBet) {
        zeroCell.classList.add('selected');
        updateSelectedBetsList();
    } else {
        zeroCell.classList.remove('selected');
        updateSelectedBetsList();
    }

    // Adding numbers 1 to 36 in rows of three columns each
    for (var i = 1; i <= 36; i += 3) {
        var row = table.insertRow();
        for (var j = i; j < i + 3; j++) {
            var cell = row.insertCell();
            cell.textContent = j;
            cell.classList.add('num' + j); // Add class numX where X is the number
            cell.onclick = function() {
                placeBet('number', parseInt(this.textContent));
            };
            var bet = gameState.selectedNumbers.find(item => item.number === j);
            if (bet) {
                cell.classList.add('selected');
                updateSelectedBetsList();
            } else {
                cell.classList.remove('selected');
                updateSelectedBetsList();
            }
        }
    }
}

