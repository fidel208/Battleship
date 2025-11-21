import GameController from "./Gamecontroller.js";

export default function DOMController() {
  const game = GameController();

  const playerBoardDiv = document.querySelector("#player-board");
  const computerBoardDiv = document.querySelector("#computer-board");
  const statusDiv = document.querySelector("#status");

  const rotateBtn = document.querySelector("#rotate-btn");
  const randomBtn = document.querySelector("#random-btn");

  let direction = "horizontal";
  let shipsToPlace = [5, 4, 3, 3, 2];
  let placingPhase = true;

  rotateBtn.addEventListener("click", () => {
    direction = direction === "horizontal" ? "vertical" : "horizontal";
    statusDiv.textContent = `Direction: ${direction}`;
  });

  randomBtn.addEventListener("click", () => {
    randomPlacement();
    finishPlacement();
  });

  function randomPlacement() {
    shipsToPlace.forEach((length) => {
      let placed = false;

      while (!placed) {
        const x = Math.floor(Math.random() * 10);
        const y = Math.floor(Math.random() * 10);
        const dir = Math.random() < 0.5 ? "horizontal" : "vertical";

        placed = !!game.player.gameboard.placeShip(length, [x, y], dir);
      }
    });

    shipsToPlace = [];
  }

  function handlePlacement(x, y) {
    const length = shipsToPlace[0];
    const placed = game.player.gameboard.placeShip(length, [x, y], direction);

    if (placed) {
      shipsToPlace.shift();
    }

    if (shipsToPlace.length === 0) {
      finishPlacement();
    }
  }

  function finishPlacement() {
    placingPhase = false;
    statusDiv.textContent = "Game Started! Attack the enemy board.";
    renderBoard(playerBoardDiv, game.player.gameboard, false);
    renderBoard(computerBoardDiv, game.computer.gameboard, true);
  }

  function renderBoard(boardDiv, gameboard, clickable = false) {
    boardDiv.innerHTML = "";

    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 10; x++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        const isShip = gameboard.ships.some((s) =>
          s.coordinates.some((c) => c[0] === x && c[1] === y)
        );
        const isHit = gameboard.hitShots.some((c) => c[0] === x && c[1] === y);
        const isMiss = gameboard.missedShots.some(
          (c) => c[0] === x && c[1] === y
        );

        if (isShip && boardDiv === playerBoardDiv) cell.classList.add("ship");
        if (isHit) cell.classList.add("hit");
        if (isMiss) cell.classList.add("miss");

        if (placingPhase && boardDiv === playerBoardDiv) {
          cell.addEventListener("click", () => {
            handlePlacement(x, y);
            updateDOM();
          });
        }

        else if (!placingPhase && clickable && !isHit && !isMiss) {
          cell.addEventListener("click", () => {
            const winner = game.playTurn([x, y]);
            updateDOM();
            if (winner) statusDiv.textContent = winner + " wins!";
          });
        }

        boardDiv.appendChild(cell);
      }
    }
  }

  function updateDOM() {
    renderBoard(playerBoardDiv, game.player.gameboard, false);
    renderBoard(computerBoardDiv, game.computer.gameboard, !placingPhase);
  }

  statusDiv.textContent = "Place your ships. Click your board.";
  updateDOM();
}
