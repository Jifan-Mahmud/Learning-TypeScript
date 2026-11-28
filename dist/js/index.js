"use strict";
console.log("Hello, World!");
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
const result = divide(10, 6);
console.log(result.toFixed(2));
console.log(divide(10, 5)); // This will throw an error
//# sourceMappingURL=index.js.map