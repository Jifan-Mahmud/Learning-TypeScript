const fruits: string[] = ["apple", "banana", "orange", "grape", "kiwi"];

const numbers: number[] = [1, 2, 3, 4, 5];

function getFruitsItems<T>(items: T[]): T{
    return items[0];
}

const fruitItems = getFruitsItems(fruits);
const numberItems = getFruitsItems(numbers);
console.log(fruitItems.toUpperCase()); // Output: ["apple", "banana", "orange", "grape", "kiwi"]
console.log(numberItems); // Output: [1, 2, 3, 4, 5]