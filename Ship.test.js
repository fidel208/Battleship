import Ship from './Ship.js';

test('ship has correct length', () => {
  const ship = new Ship(3);
  expect(ship.length).toBe(3);
});

test('hit() increments hits', () => {
  const ship = new Ship(4);
  ship.hit();
  ship.hit();
  expect(ship.hits).toBe(2);
});

test('isSunk returns false when not fully hit', () => {
  const ship = new Ship(2);
  ship.hit();
  expect(ship.isSunk()).toBe(false);
});

test('isSunk returns true when fully hit', () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});
