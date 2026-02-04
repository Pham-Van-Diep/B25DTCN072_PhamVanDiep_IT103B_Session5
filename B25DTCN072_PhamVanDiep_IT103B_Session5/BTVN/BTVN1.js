let pay = [];
let bookPay = parseInt(prompt("Bạn muốn trả bao nhiêu cuốn sách?"));

if (isNaN(bookPay) || bookPay <= 0) {
  alert("Vui lòng nhập một số nguyên dương lớn hơn 0!");
} else {
  for (let i = 1; i <= bookPay; i++) {
    let nameBook = prompt(`Nhập tên cuốn sách thứ ${i}:`);
    pay.push(nameBook);
  }

  console.log(`Tổng số sách đã được trả: ${pay.length} - BTVN1.js:12`);
  console.log("Danh sách sách đã trả: - BTVN1.js:13");
  for (let j = 0; j < pay.length; j++) {
    console.log(`${j + 1}. ${pay[j]} - BTVN1.js:15`);
  }
}
