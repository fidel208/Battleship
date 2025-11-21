import Player from "./Player.js";

export default function GameController() {
  const player = new Player("human");
  const computer = new Player("computer");

  player.gameboard.placeShip(3, [0, 0], "horizontal");
  player.gameboard.placeShip(2, [5, 5], "vertical");

  computer.gameboard.placeShip(3, [2, 2], "horizontal");
  computer.gameboard.placeShip(2, [7, 1], "vertical");

  let currentPlayer = player;
  let gameOver = false;

  function isGameOver() {
    if (player.gameboard.allShipsSunk()) {
      gameOver = true;
      return "computer";
    }
    if (computer.gameboard.allShipsSunk()) {
      gameOver = true;
      return "player";
    }
    return null;
  }

  function playTurn(coord) {
    if (gameOver) return;

    if (currentPlayer === player) {
      player.attack(computer, coord);
      currentPlayer = computer;
    }

    const winner = isGameOver();
    if (winner) return winner;

    let result;
    do {
      result = computer.randomAttack(player);
    } while (
      player.gameboard.hitShots
        .concat(player.gameboard.missedShots)
        .some((c) => c[0] === result?.coord?.[0] && c[1] === result?.coord?.[1])
    );

    currentPlayer = player;

    return isGameOver();
  }

  return {
    player,
    computer,
    playTurn,
    isGameOver,
  };
}
