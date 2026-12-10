
"use strict";

let stickers = [
    "silny Lew", "puszysta Panda", "zwinny Tygrys", "pasiasta Zebra",
    "ogromny Słoń", "groźny Krokodyl", "wysoka Żyrafa", "przebiegła Małpa",
    "dumny Orzeł", "tajemniczy Wąż"
];



function randomSticker() {
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];
}

let counter = 0;
let table = document.getElementById('album');

function addToAlbum() {
    let naklejka = randomSticker();
    counter = counter + 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = naklejka;



}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);
