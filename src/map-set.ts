const data = new Set<number | string | boolean>();

data.add(1);
data.add("Hello");
data.add(true);

// console.log(data);

const player = new Map<string, number>();
player.set("John", 25);
player.set("Alice", 30);
player.set("Bob", 28);

// console.log(Object.fromEntries(player));

const ober = new Map<string, number>();

function addOber(juice : string){
    const quntity = (ober.get(juice) ?? 0 ) +1 ;
    ober.set(juice, quntity);
}

addOber("Apple");
addOber("Banana");
addOber("Apple");
addOber("Orange");
addOber("Banana");
addOber("Apple");

console.log(Object.fromEntries(ober));


