console.log("Jifan Mahmud");

const nameInput = document.querySelector<HTMLInputElement>("#name");
const emailInput = document.querySelector<HTMLInputElement>("#email");
const button = document.querySelector<HTMLButtonElement>("#submit");
if (button && nameInput && emailInput) {
button.addEventListener("click", (event: Event) => {
    event.preventDefault();
    const name = (nameInput as HTMLInputElement).value;
    const email = (emailInput as HTMLInputElement).value;

    console.log(`Name: ${name}, Email: ${email}`);
    alert(`Name: ${name}, Email: ${email}`);
})}