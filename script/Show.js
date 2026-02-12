
export function showNumber(type, value) {
    let cells = document.querySelectorAll('td');
    if (type === 'color')
    {
        if (value === 'red') {

            cells[1].classList.add('hovered');
            cells[3].classList.add('hovered');
            cells[5].classList.add('hovered');
            cells[7].classList.add('hovered');
            cells[9].classList.add('hovered');
            cells[12].classList.add('hovered');
            cells[14].classList.add('hovered');
            cells[16].classList.add('hovered');
            cells[18].classList.add('hovered');
            cells[19].classList.add('hovered');
            cells[21].classList.add('hovered');
            cells[23].classList.add('hovered');
            cells[25].classList.add('hovered');
            cells[27].classList.add('hovered');
            cells[30].classList.add('hovered');
            cells[32].classList.add('hovered');
            cells[34].classList.add('hovered');
            cells[36].classList.add('hovered');
        } else if (value === 'black') {

            cells[2].classList.add('hovered');
            cells[4].classList.add('hovered');
            cells[6].classList.add('hovered');
            cells[8].classList.add('hovered');
            cells[10].classList.add('hovered');
            cells[11].classList.add('hovered');
            cells[13].classList.add('hovered');
            cells[15].classList.add('hovered');
            cells[17].classList.add('hovered');
            cells[20].classList.add('hovered');
            cells[22].classList.add('hovered');
            cells[24].classList.add('hovered');
            cells[26].classList.add('hovered');
            cells[28].classList.add('hovered');
            cells[29].classList.add('hovered');
            cells[31].classList.add('hovered');
            cells[33].classList.add('hovered');
            cells[35].classList.add('hovered');
        }
    } else if (type === 'parity')
    {
        if (value === 'EVEN') {

            cells[2].classList.add('hovered');
            cells[4].classList.add('hovered');
            cells[6].classList.add('hovered');
            cells[8].classList.add('hovered');
            cells[10].classList.add('hovered');
            cells[12].classList.add('hovered');
            cells[14].classList.add('hovered');
            cells[16].classList.add('hovered');
            cells[18].classList.add('hovered');
            cells[20].classList.add('hovered');
            cells[22].classList.add('hovered');
            cells[24].classList.add('hovered');
            cells[26].classList.add('hovered');
            cells[28].classList.add('hovered');
            cells[30].classList.add('hovered');
            cells[32].classList.add('hovered');
            cells[34].classList.add('hovered');
            cells[36].classList.add('hovered');

        } else if (value === 'ODD') {

            cells[1].classList.add('hovered');
            cells[3].classList.add('hovered');
            cells[5].classList.add('hovered');
            cells[7].classList.add('hovered');
            cells[9].classList.add('hovered');
            cells[11].classList.add('hovered');
            cells[13].classList.add('hovered');
            cells[15].classList.add('hovered');
            cells[17].classList.add('hovered');
            cells[19].classList.add('hovered');
            cells[21].classList.add('hovered');
            cells[23].classList.add('hovered');
            cells[25].classList.add('hovered');
            cells[27].classList.add('hovered');
            cells[29].classList.add('hovered');
            cells[31].classList.add('hovered');
            cells[33].classList.add('hovered');
            cells[35].classList.add('hovered');

        }
    } else if (type === 'split') {
        if (value === '1TO18') {

            cells[1].classList.add('hovered');
            cells[2].classList.add('hovered');
            cells[3].classList.add('hovered');
            cells[4].classList.add('hovered');
            cells[5].classList.add('hovered');
            cells[6].classList.add('hovered');
            cells[7].classList.add('hovered');
            cells[8].classList.add('hovered');
            cells[9].classList.add('hovered');
            cells[10].classList.add('hovered');
            cells[11].classList.add('hovered');
            cells[12].classList.add('hovered');
            cells[13].classList.add('hovered');
            cells[14].classList.add('hovered');
            cells[15].classList.add('hovered');
            cells[16].classList.add('hovered');
            cells[17].classList.add('hovered');
            cells[18].classList.add('hovered');

        } else if (value === '19TO36') {

            cells[19].classList.add('hovered');
            cells[20].classList.add('hovered');
            cells[21].classList.add('hovered');
            cells[22].classList.add('hovered');
            cells[23].classList.add('hovered');
            cells[24].classList.add('hovered');
            cells[25].classList.add('hovered');
            cells[26].classList.add('hovered');
            cells[27].classList.add('hovered');
            cells[28].classList.add('hovered');
            cells[29].classList.add('hovered');
            cells[30].classList.add('hovered');
            cells[31].classList.add('hovered');
            cells[32].classList.add('hovered');
            cells[33].classList.add('hovered');
            cells[34].classList.add('hovered');
            cells[35].classList.add('hovered');
            cells[36].classList.add('hovered');

        }
    } else if (type === 'third') {
        if (value === '1ST12') {

            cells[1].classList.add('hovered');
            cells[2].classList.add('hovered');
            cells[3].classList.add('hovered');
            cells[4].classList.add('hovered');
            cells[5].classList.add('hovered');
            cells[6].classList.add('hovered');
            cells[7].classList.add('hovered');
            cells[8].classList.add('hovered');
            cells[9].classList.add('hovered');
            cells[10].classList.add('hovered');
            cells[11].classList.add('hovered');
            cells[12].classList.add('hovered');

        } else if (value === '2ND12') {

            cells[13].classList.add('hovered');
            cells[14].classList.add('hovered');
            cells[15].classList.add('hovered');
            cells[16].classList.add('hovered');
            cells[17].classList.add('hovered');
            cells[18].classList.add('hovered');
            cells[19].classList.add('hovered');
            cells[20].classList.add('hovered');
            cells[21].classList.add('hovered');
            cells[22].classList.add('hovered');
            cells[23].classList.add('hovered');
            cells[24].classList.add('hovered');

        } else if (value === '3RD12') {

            cells[25].classList.add('hovered');
            cells[26].classList.add('hovered');
            cells[27].classList.add('hovered');
            cells[28].classList.add('hovered');
            cells[29].classList.add('hovered');
            cells[30].classList.add('hovered');
            cells[31].classList.add('hovered');
            cells[32].classList.add('hovered');
            cells[33].classList.add('hovered');
            cells[34].classList.add('hovered');
            cells[35].classList.add('hovered');
            cells[36].classList.add('hovered');

        }
    } else if (type === 'col') {
        if (value === '1STCOL') {

            cells[1].classList.add('hovered');
            cells[4].classList.add('hovered');
            cells[7].classList.add('hovered');
            cells[10].classList.add('hovered');
            cells[13].classList.add('hovered');
            cells[16].classList.add('hovered');
            cells[19].classList.add('hovered');
            cells[22].classList.add('hovered');
            cells[25].classList.add('hovered');
            cells[28].classList.add('hovered');
            cells[31].classList.add('hovered');
            cells[34].classList.add('hovered');

        } else if (value === '2NDCOL') {

            cells[2].classList.add('hovered');
            cells[5].classList.add('hovered');
            cells[8].classList.add('hovered');
            cells[11].classList.add('hovered');
            cells[14].classList.add('hovered');
            cells[17].classList.add('hovered');
            cells[20].classList.add('hovered');
            cells[23].classList.add('hovered');
            cells[26].classList.add('hovered');
            cells[29].classList.add('hovered');
            cells[32].classList.add('hovered');
            cells[35].classList.add('hovered');

        } else if (value === '3RDCOL') {

            cells[3].classList.add('hovered');
            cells[6].classList.add('hovered');
            cells[9].classList.add('hovered');
            cells[12].classList.add('hovered');
            cells[15].classList.add('hovered');
            cells[18].classList.add('hovered');
            cells[21].classList.add('hovered');
            cells[24].classList.add('hovered');
            cells[27].classList.add('hovered');
            cells[30].classList.add('hovered');
            cells[33].classList.add('hovered');
            cells[36].classList.add('hovered');

        }
    }
}

export function showNumberSet(type, where, number) {
    let cells = document.querySelectorAll('td');
    if (type === 'number') {

        if (where === 'SG') {

                hideNumberSet(type, number, 0);

            if (number <= 3) {
                if (parseInt(number) === 1) {
                    //4 selected avec le 0
                    cells[0].classList.add('hovered2');
                    cells[number].classList.add('hovered2');
                    cells[parseInt(number) + 1].classList.add('hovered2');
                    cells[parseInt(number) + 2].classList.add('hovered2');

                } else if (number !== 0) {
                    //3 selected avec le 0
                    cells[0].classList.add('hovered2');
                    cells[number].classList.add('hovered2');
                    cells[number - 1].classList.add('hovered2');
                }

            } else if ((number+2)%3 === 0) {
                //6 Selected
                cells[number].classList.add('hovered2');
                cells[number - 1].classList.add('hovered2');
                cells[number - 2].classList.add('hovered2');
                cells[number - 3].classList.add('hovered2');
                cells[parseInt(number) + 1].classList.add('hovered2');
                cells[parseInt(number) + 2].classList.add('hovered2');
            } else {
                //4 Selected
                cells[number].classList.add('hovered2');
                cells[number - 1].classList.add('hovered2');
                cells[number - 3].classList.add('hovered2');
                cells[number - 4].classList.add('hovered2');
            }

        } else if (where === 'SD') {

            hideNumberSet(type, number);
            if (number <= 3) {
                if (parseInt(number) === 3) {
                    //4 selected avec le 0
                    cells[0].classList.add('hovered2');
                    cells[number].classList.add('hovered2');
                    cells[number-2].classList.add('hovered2');
                    cells[number-1].classList.add('hovered2');

                } else if (number !== 0) {
                    //3 selected avec le 0
                    cells[0].classList.add('hovered2');
                    cells[number].classList.add('hovered2');
                    cells[parseInt(number)+1].classList.add('hovered2');

                }
            } else if (number%3 === 0) {
                //6 Selected
                cells[number].classList.add('hovered2');
                cells[number-1].classList.add('hovered2');
                cells[number-2].classList.add('hovered2');
                cells[number-3].classList.add('hovered2');
                cells[number-4].classList.add('hovered2');
                cells[number-5].classList.add('hovered2');

            } else {
                //4 Selected
                cells[number].classList.add('hovered2');
                cells[parseInt(number)+1].classList.add('hovered2');
                cells[number-2].classList.add('hovered2');
                cells[number-3].classList.add('hovered2');

            }

        } else if (where === 'IG') {

            hideNumberSet(type, number);
            if (number !== 0) {
                if ((number+2)%3 === 0) {
                    //6 Selected
                    cells[number].classList.add('hovered2');
                    cells[parseInt(number)+1].classList.add('hovered2');
                    cells[parseInt(number)+2].classList.add('hovered2');
                    cells[parseInt(number)+3].classList.add('hovered2');
                    cells[parseInt(number)+4].classList.add('hovered2');
                    cells[parseInt(number)+5].classList.add('hovered2');

                } else {
                    //4 Selected
                    cells[number].classList.add('hovered2');
                    cells[number-1].classList.add('hovered2');
                    cells[parseInt(number) + 2].classList.add('hovered2');
                    cells[parseInt(number) + 3].classList.add('hovered2');

                }
            }

        } else if (where === 'ID') {

            hideNumberSet(type, number);
            if (number !== 0) {
                if (number%3 === 0) {
                    //6 Selected
                    cells[number].classList.add('hovered2');
                    cells[parseInt(number)+1].classList.add('hovered2');
                    cells[parseInt(number)+2].classList.add('hovered2');
                    cells[parseInt(number)+3].classList.add('hovered2');
                    cells[number-1].classList.add('hovered2');
                    cells[number-2].classList.add('hovered2');

                } else {
                    //4 Selected
                    cells[number].classList.add('hovered2');
                    cells[parseInt(number) + 1].classList.add('hovered2');
                    cells[parseInt(number) + 3].classList.add('hovered2');
                    cells[parseInt(number) + 4].classList.add('hovered2');

                }
            }


        } else if (where === 'G') {

            hideNumberSet(type, number);
            if (parseInt(number) !== 0) {
                if ((number + 2) % 3 === 0) {
                    cells[number].classList.add('hovered2');
                    cells[parseInt(number) + 1].classList.add('hovered2');
                    cells[parseInt(number) + 2].classList.add('hovered2');
                } else {
                    cells[number].classList.add('hovered2');
                    cells[number - 1].classList.add('hovered2');
                }
            }

        } else if (where === 'D') {

            hideNumberSet(type, number);
            if (parseInt(number) !== 0) {
                if (parseInt(number) % 3 === 0) {

                    cells[number].classList.add('hovered2');
                    cells[number - 1].classList.add('hovered2');
                    cells[number - 2].classList.add('hovered2');

                } else {
                    cells[number].classList.add('hovered2');
                    cells[parseInt(number) + 1].classList.add('hovered2');
                }
            }

        } else if (where === 'S') {

            hideNumberSet(type, number);
            if (number <= 2) {
                cells[0].classList.add('hovered2');
                cells[number].classList.add('hovered2');
            } else {
                cells[number].classList.add('hovered2');
                cells[number-3].classList.add('hovered2');
            }


        } else if (where === 'I') {

            hideNumberSet(type, number);
            if (parseInt(number) !== 0) {
                cells[number].classList.add('hovered2');
                cells[parseInt(number) + 3].classList.add('hovered2');
            }

        }
    }
}

function add(num) {
    num ++;
}

export function hideNumberSet(type, value) {
    document.querySelectorAll('.hovered2').forEach(cell => {
        cell.classList.remove('hovered2');
    });
}

export function hideNumber(type, value) {
    document.querySelectorAll('.hovered').forEach(cell => {
        cell.classList.remove('hovered');
    });
}