type DivideResult = [number, number];
function divide4(a: number, b: number): DivideResult {
    const quotient = a / b;
    const remainder = a % b;
    return [quotient, remainder];
}

const result4 : DivideResult = divide4(10, 3);
console.log(`Quotient: ${result4[0]}, Remainder: ${result4[1]}`);