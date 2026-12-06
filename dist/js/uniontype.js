"use strict";
function printID(id) {
    if (typeof id === "string") {
        console.log(`ID is a string: ${id.toUpperCase()}`);
    }
    else {
        console.log(`ID is a number: ${id}`);
    }
}
function calculateArea(shape) {
    if ("width" in shape && "height" in shape) {
        return shape.width * shape.height;
    }
    else if ("radius" in shape) {
        return Math.PI * shape.radius * shape.radius;
    }
    else if ("sideLength" in shape) {
        return shape.sideLength * shape.sideLength;
    }
    else {
        throw new Error("Unknown shape");
    }
}
const rectangle = { width: 5, height: 10 };
const circle = { radius: 7 };
const square = { sideLength: 4 };
console.log(calculateArea(rectangle)); // 50
console.log(calculateArea(circle)); // 153.93804002589985
console.log(calculateArea(square)); // 16
//# sourceMappingURL=uniontype.js.map