import gameState from './entities.js';

export function Reset() {
    if (gameState.balance !== 0) {
        alert("Balance pas encore à 0");
    } else if (length(gameState.selectedNumbers) !== 0){
        alert("Vous avez un bet sur un nombre");
    } else if (length(gameState.colBets) !== 0){
        alert("Vous avez un bet sur une couleur");
    } else if (length(gameState.parityBets) !== 0){
        alert("Vous avez un bet sur une parité");
    } else if (length(gameState.splitBets) !== 0){
        alert("Vous avez un bet sur un split");
    } else if (length(gameState.thirdBets) !== 0){
        alert("Vous avez un bet sur un tier");
    } else if (length(gameState.doubleBets) !== 0){
        alert("Vous avez un bet sur un double");
    } else if (length(gameState.tripleBets) !== 0){
        alert("Vous avez un bet sur un triple");
    } else if (length(gameState.quadBets) !== 0){
        alert("Vous avez un bet sur un quad");
    } else if (length(gameState.sixBets) !== 0){
        alert("Vous avez un bet sur un six-tuple");
    } else {
        alert("--------------");
        gameState.balance += 100;
        document.getElementById('balance').innerText = 'Solde : $' + gameState.balance;
    }
    alert("mmmmmmmmmm");
}

