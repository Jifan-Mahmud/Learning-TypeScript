enum Color {
    Red = "Red",
    Green = "Green",
    Blue = "Blue"
}

type TShirt = {
    color: Color;
    size: string;
};
const myShirt: TShirt = {
    color: Color.Red,
    size: "M"
};
const anotherShirt: TShirt = {
    color: Color.Green,
    size: "L"
};

const anotherShirt2: TShirt = {
    color: Color.Blue,
    size: "S"
};

console.log(myShirt,anotherShirt,anotherShirt2)


enum Direction {
    Up =1 ,
    Down ,
    Left ,
    Right,
}

const myDirection: Direction = Direction.Up;
const anotherDirection: Direction = Direction.Left;
const anotherDirection2: Direction = Direction.Right;
const myDirectionValue: number = Direction.Down;
console.log(myDirection, anotherDirection, anotherDirection2, myDirectionValue);