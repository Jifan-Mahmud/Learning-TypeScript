"use strict";
console.log("Jifan Mahmud");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const button = document.querySelector("#submit");
if (button && nameInput && emailInput) {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        const name = nameInput.value;
        const email = emailInput.value;
        console.log(`Name: ${name}, Email: ${email}`);
        alert(`Name: ${name}, Email: ${email}`);
    });
}
//# sourceMappingURL=Email.js.map