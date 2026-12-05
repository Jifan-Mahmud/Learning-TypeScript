type database = {
  host: string;
  port: number;
};

interface objectDefind {
  name: string;
  age: number;
  isActive: boolean;
  database: database;
  address: {
    street: string;
    city: string;
    country: string;
  };
}

type player = [string, number, boolean];

const player1: player[] = [
  ["John", 25, true],
  ["Alice", 30, false],
  ["Bob", 28, true]
];

type oder =readonly [number,number,number];

const cart: oder = [1, 2, 3];


console.log(cart)
