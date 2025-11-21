import Gameboard from "./Gameboard.js";

export default class Player {
    constructor(type = "human") {
        this.type = type;
        this.gameboard = new Gameboard();
    }

    attack(opponent, coord) {
        return opponent.gameboard.receiveAttack(coord);
    }

    randomAttack(opponent) {
        if(this.type !== "computer") {
            return;
        }

        const x = Math.floor(Math.random() * 10);
        const y = Math.floor(Math.random() * 10);

        return opponent.gameboard.receiveAttack([x, y]);
    }
}