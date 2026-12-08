import { z } from "zod";

const userSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(), // 'titele' নয়, সঠিক বানান 'title'
  body: z.string(),
});

const usersSchema = z.array(userSchema);

type Post = z.infer<typeof userSchema>;

const header = document.getElementById("heading") as HTMLHeadingElement;
const button = document.getElementById("btn") as HTMLButtonElement;
let user: Post[] = [];

button.addEventListener("click", async () => {
  header.textContent = "Hello, TypeScript!";
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const rawData = await response.json();

  // Zod দিয়ে runtime-এ API ডেটা যাচাই করা
  const result = usersSchema.safeParse(rawData);
  if (!result.success) {
    console.error("Invalid data:", result.error);
    return;
  }

  user = result.data;
  if (user[1]) {
    userData(user[1]);
  }
});

function userData(data: Post): void {
  console.log("userId", data.userId);
  console.log("id", data.id);
  console.log("title", data.title);
  console.log("body", data.body);
}