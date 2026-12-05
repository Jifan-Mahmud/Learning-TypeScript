type ID = string | number;

function printID(id: ID): void {
    if (typeof id === "string") {
        console.log(`ID is a string: ${id.toUpperCase()}`);
    } else {
        console.log(`ID is a number: ${id}`);
    }
} 

// printID("abc123");
// printID(456);

type Rectangular = {
    width: number;
    height: number;
};

type Circular = {
    radius: number;
};

type Square = {
    sideLength: number;
};

function calculateArea(shape: Rectangular | Circular | Square): number {
    if ("width" in shape && "height" in shape) {
        return shape.width * shape.height;
    } else if ("radius" in shape) {
        return Math.PI * shape.radius * shape.radius;
    } else if ("sideLength" in shape) {
        return shape.sideLength * shape.sideLength;
    } else {
        throw new Error("Unknown shape");
    }
}

const rectangle: Rectangular = { width: 5, height: 10 };
const circle: Circular = { radius: 7 };
const square: Square = { sideLength: 4 };

console.log(calculateArea(rectangle)); // 50
console.log(calculateArea(circle)); // 153.93804002589985
console.log(calculateArea(square)); // 16