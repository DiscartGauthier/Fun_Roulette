import { showNumberSet, hideNumberSet } from "./Show.js";


export function NumberVerif() {
    document.querySelectorAll('td').forEach(element => {
        element.addEventListener('mousemove', function (event) {
            var rect = element.getBoundingClientRect();

            var borderWidth = 5; // La largeur de la bordure
            var x = event.clientX - rect.left; // Position X du clic par rapport au coin gauche de l'élément
            var y = event.clientY - rect.top;  // Position Y du clic par rapport au coin haut de l'élément
            var width = rect.width; // Largeur de l'élément
            var height = rect.height; // Hauteur de l'élément

            var number = element.textContent;

            if (x <= borderWidth && y <= borderWidth) {
                //Coin supp Gauche
                showNumberSet('number', 'SG', number);

            } else if (x >= width - borderWidth && y <= borderWidth) {
                //Coin supp Droit
                showNumberSet('number', 'SD', number);

            } else if (x <= borderWidth && y >= height - borderWidth) {
                //Coin inf Gauche
                showNumberSet('number', 'IG', number);

            } else if (x >= width - borderWidth && y >= height - borderWidth) {
                //Coin inf Droit
                showNumberSet('number', 'ID', number);

            } else if (x <= borderWidth) {
                //Bordure Gauche
                showNumberSet('number', 'G', number);

            } else if (x >= width - borderWidth) {
                //Bordure Droite
                showNumberSet('number', 'D', number);

            } else if (y <= borderWidth) {
                //Bordure Supérieur
                showNumberSet('number', 'S', number);

            } else if (y <= borderWidth) {
                //Bordure Inférieur
                showNumberSet('number', 'I', number);

            } else {
                hideNumberSet('number', number);
            }
        });

        element.addEventListener('click', function (event) {
            var rect = element.getBoundingClientRect();

            var borderWidth = 5; // La largeur de la bordure
            var x = event.clientX - rect.left; // Position X du clic par rapport au coin gauche de l'élément
            var y = event.clientY - rect.top;  // Position Y du clic par rapport au coin haut de l'élément
            var width = rect.width; // Largeur de l'élément
            var height = rect.height; // Hauteur de l'élément

            var number = element.textContent;

            if (x <= borderWidth && y <= borderWidth) {
                //Coin supp Gauche
                console.log("Coin supp Gauche");

            } else if (x >= width - borderWidth && y <= borderWidth) {
                //Coin supp Droit
                console.log("Coin supp Droit");

            } else if (x <= borderWidth && y >= height - borderWidth) {
                //Coin inf Gauche
                console.log("Coin inf Gauche");

            } else if (x <= borderWidth && y >= height - borderWidth) {
                //Coin inf Droit
                console.log("Coin inf Droit");

            } else if (x <= borderWidth) {
                //Bordure Gauche
                console.log("Bordure Gauche");

            } else if (x >= width - borderWidth) {
                //Bordure Droite
                console.log("Bordure Droite");

            } else if (y <= borderWidth) {
                //Bordure Supérieur
                console.log("Bordure Supérieur");

            } else if (y <= borderWidth) {
                //Bordure Inférieur
                console.log("Bordure Inférieur");

            } else {
                console.log("Else");
            }
        });

    });
}