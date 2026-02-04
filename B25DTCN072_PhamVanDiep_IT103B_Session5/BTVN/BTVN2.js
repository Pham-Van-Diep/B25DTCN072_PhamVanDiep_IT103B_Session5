let late = [];
let bookLate = prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");
if (isNaN(bookLate) || bookLate <= 0) {
  alert("Vui lòng nhập một số nguyên dương lớn hơn 0!");
} else {
  for (let i = 1; i <= bookLate; i++) {
    let nameBook = prompt(`Nhập tên cuốn sách thứ ${i}:`);
    late.push(nameBook);
  }
  console.log(`Tổng số sách đã được trả: ${late.length}  BTVN1.js:12`);
  console.log("Danh sách sách đã trả:  BTVN1.js:13 - BTVN2.js:13");
  4;
  let long = 0;
  for (let j = 0; j < late.length; j++) {
    console.log(`${j + 1}. ${late[j]}  BTVN1.js:15 - BTVN2.js:17`);
    if (late[j].length > 20) {
      long = long + 1;
    }
  }
  console.log(`Số lượng sách có tên dài hơn 20 ký tự: ${long} - BTVN2.js:22`);
}
