export function updateColorOptions() {
    var numberChoice = document.getElementById('choice');
    var selectedChoice = numberChoice.value;

    if (selectedChoice === 'number') {
        document.querySelectorAll('.color-box').forEach(box => {
            box.classList.remove('selected');
        });
        document.querySelectorAll('.parity-box').forEach(box => {
            box.classList.remove('selected');
        });
        document.querySelectorAll('.split-box').forEach(box => {
            box.classList.remove('selected');
        });
        document.querySelectorAll('.col-box').forEach(box => {
            box.classList.remove('selected');
        });
    }
}

export function updateNumberOptions() {
    var colorChoice = document.querySelector('.color-box.selected');
    var parityChoice = document.querySelector('.parity-box.selected');
    var splitChoice = document.querySelector('.split-box.selected');
    var thirdChoice = document.querySelector('.third-box.selected');
    var colChoice = document.querySelector('.col-box.selected');
    var numberChoice = document.getElementById('choice');

    if (colorChoice) {
        numberChoice.value = 'number';
        document.querySelectorAll('.color-box').forEach(box => {
            box.classList.remove('selected');
        });
    } else if (parityChoice) {
        document.querySelectorAll('.parity-box').forEach(box => {
            box.classList.remove('selected');
        });
    } else if (splitChoice) {
        document.querySelectorAll('.split-box').forEach(box => {
            box.classList.remove('selected');
        });
    } else if (thirdChoice) {
        document.querySelectorAll('.third-box').forEach(box => {
            box.classList.remove('selected');
        });
    } else if (colChoice) {
        document.querySelectorAll('.col-box').forEach(box => {
            box.classList.remove('selected');
        });
    }
}
