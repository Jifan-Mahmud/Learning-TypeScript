let fullName: string;
fullName = "Jifan Mahmud";
 

const newName: string = fullName.replace("Jifan", "John");

// type info = {
//   name: string;
//   age: number;
//   isActive: boolean;
// };

interface info {
  name: string;
  age: number;
  isActive: boolean;
}

const user : info = {
  name: newName,
  age: 30,
  isActive: true
};

console.log(user.name);


