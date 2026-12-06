"use strict";
var Color;
(function (Color) {
    Color["Red"] = "Red";
    Color["Green"] = "Green";
    Color["Blue"] = "Blue";
})(Color || (Color = {}));
const myShirt = {
    color: Color.Red,
    size: "M"
};
const anotherShirt = {
    color: Color.Green,
    size: "L"
};
const anotherShirt2 = {
    color: Color.Blue,
    size: "S"
};
console.log(myShirt, anotherShirt, anotherShirt2);
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
    Direction[Direction["Left"] = 3] = "Left";
    Direction[Direction["Right"] = 4] = "Right";
})(Direction || (Direction = {}));
const myDirection = Direction.Up;
const anotherDirection = Direction.Left;
const anotherDirection2 = Direction.Right;
const myDirectionValue = Direction.Down;
console.log(myDirection, anotherDirection, anotherDirection2, myDirectionValue);
//# sourceMappingURL=ename.js.map