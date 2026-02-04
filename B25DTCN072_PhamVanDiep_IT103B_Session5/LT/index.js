console.log("Hello - index.js:1");

//cach khoi tao mang
let number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let numbers = [];

//lay gia tri trong mang
console.log(number[3]);

//cap nhap gia tri
number[4] = 11;
console.log(number);

//xoa gia tri trong mang
number.shift();
console.log(number);

number.pop();
console.log(number);

//xoa phan tu tai vi tri bat ky
number.splice(3, 2);
console.log(number);

//them gia tri
number.unshift(-1);
console.log(number);

number.push(100);
console.log(number);

number.splice(2, 0, 35);
console.log(number);

sum = 0;
for (let index = 0; index < number.length; index++) {
  sum += number[index];
}
console.log(sum / number.length);

for (const index in number) {
  console.log(index);
}

for (const element of number) {
  console.log(element);
}

console.log(`so 3 co trong mang khong: ${number.includes(3)} - index.js:49`);

let name = ["QuocTuan"];
console.log(
  `Ten cua ban co bat dau bang chu Quoc khong: ${name.startWith("Quoc").toLowerCase()}`,
);
