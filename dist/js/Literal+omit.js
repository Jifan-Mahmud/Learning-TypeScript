"use strict";
const myColor = "red";
const anotherColor = "green";
const user1 = [];
let lastUserId = 0;
function addUser(MainUser) {
    lastUserId++;
    const newUser = {
        id: lastUserId,
        ...MainUser
    };
    user1.push(newUser);
    return newUser;
}
addUser({ name: "John Doe", email: "john.doe@example.com" });
addUser({ name: "Jane Smith", email: "jane.smith@example.com" });
console.log(user1);
//# sourceMappingURL=Literal+omit.js.map