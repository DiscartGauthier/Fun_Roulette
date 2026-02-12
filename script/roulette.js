import gameState from './entities.js';
import { numberColorMap } from './constante.js';
import { updateBettingTable, updateColorSelection, updateParitySelection, updateSplitSelection, updateThirdSelection, updateColSelection } from './betting.js';

export function spinRoulette() {
    if (gameState.selectedNumbers.length === 0 && gameState.colorBets.length === 0 && gameState.parityBets.length === 0 && gameState.splitBets.length === 0 && gameState.thirdBets.length === 0 && gameState.colBets.length === 0) {
        alert("Veuillez sélectionner quelque chose.");
        return;
    }

    var ball = document.querySelector('.ball');
    var angle = Math.floor(Math.random() * 37);

    ball.style.transform = 'translate(-50%, -50%) rotate(' + (angle * 10) + 'deg)';

    var resultText = angle === 0 ? "0" : numberColorMap[angle].number;

    var resultElement = document.getElementById('result');
    resultElement.innerText = resultText;
    resultElement.style.backgroundColor = angle === 0 ? 'green' : (numberColorMap[angle].color === 'R' ? 'red' : 'black');

    // Calcul des gains pour les paris sur les numéros
    gameState.selectedNumbers.forEach(bet => {
        if (bet.number === angle) {
            gameState.balance += bet.amount * 35;
        }
    });

    // Calcul des gains pour les paris sur les couleurs
    if (gameState.colorBets.length > 0) {
        var resultColor = numberColorMap[angle].color;
        gameState.colorBets.forEach(bet => {
            if ((resultColor === 'R' && bet.color === 'red') || (resultColor === 'B' && bet.color === 'black')) {
                gameState.balance += bet.amount * 2;
            }
        });
    }

    // Calcul des gains pour les paris sur la parité
    if (gameState.parityBets.length > 0) {
        var resultParity = angle;
        gameState.parityBets.forEach(bet => {
            if ((resultParity%2 === 0 && bet.parity === 'EVEN') || (resultParity%2 !== 0 && bet.parity === 'ODD')) {
                gameState.balance += bet.amount * 2;
            }
        });
    }

    // Calcul des gains pour les paris sur la moitié
    if (gameState.splitBets.length > 0) {
        var resultSplit = angle;
        gameState.splitBets.forEach(bet => {
            if ((resultSplit <= 18 && resultSplit >= 1 && bet.split === '1TO18') || (resultSplit <= 36 && resultSplit >= 19 && bet.split === '19TO36')) {
                gameState.balance += bet.amount * 2;
            }
        });
    }

    // Calcul des gains pour les paris sur les tiers
    if (gameState.thirdBets.length > 0) {
        var resultThird = angle;
        gameState.thirdBets.forEach(bet => {
            if ((resultThird <= 12 && resultThird >= 1 && bet.third === '1ST12') || (resultThird <= 24 && resultThird >= 13 && bet.third === '2ND12') || (resultThird <= 36 && resultThird >= 25 && bet.third === '3RD12')) {
                gameState.balance += bet.amount * 3;
            }
        });
    }

    // Calcul des gains pour les paris sur les colonnes
    if (gameState.colBets.length > 0) {
        var resultCol = angle;
        gameState.colBets.forEach(bet => {
            if ((resultCol%3 === 0 && bet.col === '3RDCOL') || ((resultCol+1)%3 === 0 && bet.col === '2NDCOL') || ((resultCol+2)%3 === 0 && bet.col === '1STCOL')) {
                gameState.balance += bet.amount * 3;
            }
        });
    }

    document.getElementById('balance').innerText = 'Solde : $' + gameState.balance;
    gameState.selectedNumbers = []; // Désélectionne tous les numéros après un spin
    gameState.colorBets = []; // Réinitialise les paris sur les couleurs
    gameState.parityBets = []; // Réinitialise les paris sur la parité
    gameState.splitBets = []; // Réinitialise les paris sur la moitié
    gameState.thirdBets = []; // Réinitialise les paris sur le tier
    gameState.colBets = []; // Réinitialise les paris sur les colonnes
    document.querySelectorAll('.selected').forEach(cell => {
        cell.classList.remove('selected');
    });
    updateBettingTable();
    updateColorSelection();
    updateParitySelection();
    updateSplitSelection();
    updateThirdSelection();
    updateColSelection();
}
