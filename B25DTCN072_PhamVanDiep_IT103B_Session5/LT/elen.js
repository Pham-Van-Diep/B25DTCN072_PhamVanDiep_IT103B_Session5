//lesson 1
let menu = [
  "Ca chi vang",
  "Bo cuan la cai",
  "Trau gac bep",
  "Trau cuon la lot",
];
console.log(menu);

//lesson 2
console.log(menu.length);

//lesson 3
console.log(menu[0]);
console.log("nau - elen.js:15", menu[0]);
console.log("an - elen.js:16", menu[0]);
console.log("ban - elen.js:17", menu[3], "voi gia 200k");

for (let i = 0; i <= menu.length - 1; i++) {
  console.log("Tang 100k voi mon - elen.js:20", menu[i]);
}

//lesson 4
menu[1] = "Bo cuon la lot";
console.log(menu);

//lesson 5
menu.push("ca bo");
console.log(menu);
menu.unshift("ma heo chay toi");
console.log(menu);

//lesson 6
menu.pop();
console.log(menu);
menu.shift();
console.log(menu);

//lesson 7
menu.splice(2, 0, "ma heo chay toi");
console.log(menu);

//lesson 8
// let newMenu = ["Bun bo hue", "pho bo", "my tom", "bun cha"];
// let concatMenu = menu.concat(newMenu);
// console.log(concatMenu);

// let index = menu.indexOf("bun bo");
// console.log(index);

// let isInMenu = menu.includes("Bun bo");
// console.log(isInMenu);

let reverseMenu = menu.reverse();
console.log(reverseMenu);

let randomString = "Hello world";
let randomStringLetter = randomString.split(" ");
let joinString = randomStringLetter.join("-");
console.log(joinString);

//lesson 9
for (let index = 0; index < menu.length; index++) {
  console.log(menu[index]);
}

//for .. in
for (let j in menu) {
  console.log(menu[j]);
}

//for .. of
for (let e of menu) {
  console.log(e);
}
