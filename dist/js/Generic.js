"use strict";
// const fruits: string[] = ["apple", "banana", "orange", "grape", "kiwi"];
// const numbers: number[] = [1, 2, 3, 4, 5];
// function getFruitsItems<T>(items: T[]): T{
//     return items[0];
// }
// // const fruitItems = getFruitsItems(fruits);
// // const numberItems = getFruitsItems(numbers);
// // console.log(fruitItems.toUpperCase()); // Output: ["apple", "banana", "orange", "grape", "kiwi"]
// // console.log(numberItems); // Output: [1, 2, 3, 4, 5]
// // Generic API
// type user = {
//     id: number;
//     name: string;
//     age: number;
//     isActive: boolean;
// }
// type product = {
//     id: number;
//     name: string;
//     price: number;
// }
// type order = {
//     id: number;
//     userId: number;
//     productIds: number[];
//     status: "pending" | "shipped" | "delivered";
// }
// //[/api/users, /api/products, /api/orders]
// async function getUser(): Promise<user[]> {
//     const response = await fetch("/api/users");
//     const data = await response.json();
//     return data;
// }
// async function getProduct(): Promise<product[]> {
//     const response = await fetch("/api/products");
//     const data = await response.json();
//     return data;
// }
// async function getOrder(): Promise<order[]> {
//     const response = await fetch("/api/orders");
//     const data = await response.json();
//     return data;
// }
// async function fetchData<T>(url: string): Promise<T> {
//     const response = await fetch(url);
//     const data = await response.json();
//     return data;
// }
// const userData = await fetchData<user[]>("/api/users");
// const productData = await fetchData<product[]>("/api/products");
// const orderData = await fetchData<order[]>("/api/orders");
// userData[0]
// const userData = await getUser();
// const productData = await getProduct();
// const orderData = await getOrder();
//# sourceMappingURL=Generic.js.map