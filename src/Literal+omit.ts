type color = "red" | "green" | "blue";

const myColor: color = "red";
const anotherColor: color = "green";

// Normal

type User = {
    id?: number;
    name: string;
    email: string;
};

interface newUser {
    name: string;
    email: string;
}

const user1: User[] = []

let lastUserId : number = 0;


function addUser(MainUser : Omit<User, "id">): User {
    lastUserId++;
    const newUser : User = {
        id: lastUserId,
        ...MainUser
    };
    user1.push(newUser);
    return newUser;
}

addUser({ name: "John Doe", email: "john.doe@example.com" });
addUser({ name: "Jane Smith", email: "jane.smith@example.com" });

console.log(user1);