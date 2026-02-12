import { placeBet, updateBettingTable, updateColorSelection, updateParitySelection, updateThirdSelection, updateColSelection } from './betting.js';
import { updateColorOptions, updateNumberOptions } from './options.js';
import { spinRoulette } from './roulette.js';
import {showNumber, hideNumber, hideNumberSet} from "./Show.js";
import {NumberVerif} from "./NumberVerif.js";
import { updateSelectedBetsList } from './SelectedBets.js';
import { Reset } from './Reset.js';

// Initialisation des éléments de la page
// Initialisation des éléments de la page
document.getElementById('choice').addEventListener('change', updateColorOptions);
updateColorOptions();
updateBettingTable();

document.querySelectorAll('.color-box').forEach(box => {
    box.addEventListener('click', function() {
        placeBet('color', this.getAttribute('data-color'));
        showNumber('color', this.getAttribute('data-color'));
        updateSelectedBetsList();
    });
    box.addEventListener('mouseenter', function() {
        showNumber('color', this.getAttribute('data-color'));
    });
    box.addEventListener('mouseleave', function() {
        hideNumber('color', this.getAttribute('data-color'));
    });
});

document.querySelectorAll('.parity-box').forEach(box => {
    box.addEventListener('click', function() {
        placeBet('parity', this.getAttribute('data-parity'));
        showNumber('parity', this.getAttribute('data-parity'));
        updateSelectedBetsList();
    });
    box.addEventListener('mouseenter', function() {
        showNumber('parity', this.getAttribute('data-parity'));
    });
    box.addEventListener('mouseleave', function() {
        hideNumber('parity', this.getAttribute('data-parity'));
    });
});

document.querySelectorAll('.split-box').forEach(box => {
    box.addEventListener('click', function() {
        placeBet('split', this.getAttribute('data-split'));
        showNumber('split', this.getAttribute('data-split'));
        updateSelectedBetsList();
    });
    box.addEventListener('mouseenter', function() {
        showNumber('split', this.getAttribute('data-split'));
    });
    box.addEventListener('mouseleave', function() {
        hideNumber('split', this.getAttribute('data-split'));
    });
});

document.querySelectorAll('.third-box').forEach(box => {
    box.addEventListener('click', function() {
        placeBet('third', this.getAttribute('data-third'));
        showNumber('third', this.getAttribute('data-third'));
        updateSelectedBetsList();
    });
    box.addEventListener('mouseenter', function() {
        showNumber('third', this.getAttribute('data-third'));
    });
    box.addEventListener('mouseleave', function() {
        hideNumber('third', this.getAttribute('data-third'));
    });
});

document.querySelectorAll('.col-box').forEach(box => {
    box.addEventListener('click', function() {
        placeBet('col', this.getAttribute('data-col'));
        showNumber('col', this.getAttribute('data-col'));
        updateSelectedBetsList();
    });
    box.addEventListener('mouseenter', function() {
        showNumber('col', this.getAttribute('data-col'));
    });
    box.addEventListener('mouseleave', function() {
        hideNumber('col', this.getAttribute('data-col'));
    });
});

document.getElementById('Reset').addEventListener("click", function() {
    Reset();
});

var elem = document.querySelector('.numbers')
elem.addEventListener('mouseenter', function () {
    NumberVerif();
});
elem.addEventListener('mouseleave', function () {
    hideNumberSet('number', 0);
});










window.spinRoulette = spinRoulette; // Expose spinRoulette à l'objet global pour pouvoir l'utiliser dans le HTML

// Mise à jour de la sélection de couleurs à l'initialisation
updateColorSelection();
updateParitySelection();
updateThirdSelection();
updateColSelection();


