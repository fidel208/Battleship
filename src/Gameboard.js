import Ship from "./Ship.js";

export default class Gameboard {
  constructor() {
    this.ships = [];
    this.missedShots = [];
    this.hitShots = [];
  }

  placeShip(length, startCoord, direction = "horizontal") {
    if (!this.canPlaceShip(length, startCoord, direction)) return false;

    const ship = new Ship(length);
    const [x, y] = startCoord;
    const coordinates = [];

    for (let i = 0; i < length; i++) {
      coordinates.push(direction === "horizontal" ? [x + i, y] : [x, y + i]);
    }

    this.ships.push({ ship, coordinates });
    return ship;
  }

  receiveAttack(coord) {
    for (const { ship, coordinates } of this.ships) {
      for (const position of coordinates) {
        if (position[0] === coord[0] && position[1] === coord[1]) {
          ship.hit();
          this.hitShots.push(coord);
          return "hit";
        }
      }
    }

    this.missedShots.push(coord);
    return "miss";
  }

  allShipsSunk() {
    return this.ships.every(({ ship }) => ship.isSunk());
  }

  canPlaceShip(length, startCoord, direction) {
    const [x, y] = startCoord;

    for (let i = 0; i < length; i++) {
      const coord = direction === "horizontal" ? [x + i, y] : [x, y + i];

      // Out of bounds (10x10)
      if (coord[0] > 9 || coord[1] > 9) return false;

      // Check overlapping
      for (const { coordinates } of this.ships) {
        if (coordinates.some((c) => c[0] === coord[0] && c[1] === coord[1])) {
          return false;
        }
      }
    }

    return true;
  }
}
