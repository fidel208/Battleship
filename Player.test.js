import Player from './Player.js';
import Gameboard from './Gameboard.js';

test('player has its own gameboard', () => {
  const player = new Player('human');
  expect(player.gameboard).toBeInstanceOf(Gameboard);
});

test('human attack sends coordinates to opponent gameboard', () => {
  const player1 = new Player('human');
  const player2 = new Player('human');

  player2.gameboard.placeShip(1, [2, 2], 'horizontal');

  const result = player1.attack(player2, [2, 2]);
  expect(result).toBe('hit');
});

test('computer player can perform a random attack', () => {
  const computer = new Player('computer');
  const opponent = new Player('human');

  opponent.gameboard.placeShip(1, [0, 0], 'horizontal');

  const result = computer.randomAttack(opponent);

  expect(['hit', 'miss']).toContain(result);
});

test('human player cannot use randomAttack', () => {
  const human = new Player('human');
  const opponent = new Player('computer');

  opponent.gameboard.placeShip(1, [0, 0]);

  const result = human.randomAttack(opponent);

  expect(result).toBeUndefined();
});
