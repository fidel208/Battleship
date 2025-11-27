import Gameboard from './Gameboard.js';
import Ship from './Ship.js';

test('placeShip stores ship at correct coordinates', () => {
  const board = new Gameboard();
  board.placeShip(3, [0, 0], 'horizontal');

  expect(board.ships[0].coordinates).toEqual([
    [0, 0],
    [1, 0],
    [2, 0]
  ]);
});

test('receiveAttack registers a hit on the correct ship', () => {
  const board = new Gameboard();
  const ship = board.placeShip(2, [3, 3], 'horizontal');

  board.receiveAttack([3, 3]);
  expect(ship.hits).toBe(1);

  board.receiveAttack([4, 3]);
  expect(ship.hits).toBe(2);
});

test('receiveAttack records missed attacks', () => {
  const board = new Gameboard();
  board.placeShip(2, [0, 0], 'horizontal');

  board.receiveAttack([5, 5]);
  expect(board.missedShots).toContainEqual([5, 5]);
});

test('allShipsSunk returns false when at least one ship is not sunk', () => {
  const board = new Gameboard();
  board.placeShip(2, [0, 0], 'horizontal');

  board.receiveAttack([0, 0]);

  expect(board.allShipsSunk()).toBe(false);
});

test('allShipsSunk returns true when all ships are sunk', () => {
  const board = new Gameboard();
  const ship1 = board.placeShip(1, [2, 2], 'horizontal');
  const ship2 = board.placeShip(2, [4, 4], 'horizontal');

  board.receiveAttack([2, 2]);

  board.receiveAttack([4, 4]);
  board.receiveAttack([5, 4]);

  expect(ship1.isSunk()).toBe(true);
  expect(ship2.isSunk()).toBe(true);
  expect(board.allShipsSunk()).toBe(true);
});
