"use strict";

const runButton = document.getElementById("run-btn");
const resetButton = document.getElementById("reset-btn");
const gameContainer = document.getElementById("game-container");
const scoreDisplay = document.getElementById("score");

let liczbaKlikniec = 0;

function przesunPrzycisk() {
    const maxX = gameContainer.clientWidth - runButton.offsetWidth;
    const maxY = gameContainer.clientHeight - runButton.offsetHeight;

    const losoweX = Math.floor(Math.random() * (maxX + 1));
    const losoweY = Math.floor(Math.random() * (maxY + 1));

    runButton.style.left = `${losoweX}px`;
    runButton.style.top = `${losoweY}px`;
}

function zliczKlikniecia() {
    liczbaKlikniec++;
    scoreDisplay.textContent = `Kliknięcia: ${liczbaKlikniec}`;
}

function resetujWynik() {
    liczbaKlikniec = 0;
    scoreDisplay.textContent = "Kliknięcia: 0";
}

runButton.addEventListener("mouseenter", przesunPrzycisk);
runButton.addEventListener("click", zliczKlikniecia);
resetButton.addEventListener("click", resetujWynik);
