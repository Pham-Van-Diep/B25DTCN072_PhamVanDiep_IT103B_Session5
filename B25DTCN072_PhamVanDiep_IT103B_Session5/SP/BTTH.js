let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choice;

do {
  let menu = `THƯ VIỆN KHOA HỌC
1 - Hiển thị sách
2 - Thêm sách mới
3 - Mượn sách
4 - Cập nhật sách
5 - Sắp xếp
0. Thoát
Nhập vào lựa chọn của bạn`;
  choice = parseInt(prompt(menu));

  switch (choice) {
    case 1:
      console.log(`Số lượng sách hiện có trong kho ${books.length} cuốn`);
      for (let i = 0; i < books.length; i++) {
        console.log(`${i + 1}. ${books[i]} - BTTH.js:21`);
      }
      break;

    case 2:
      let newBook = prompt("Nhập tên cuốn sách mới");
      if (newBook) {
        books.push(newBook);
        console.log("Đã thêm thành công! - BTTH.js:29");
      }
      break;

    case 3:
      let borrow = prompt("Nhập tên cuốn sách muốn mượn");
      let find = books.indexOf(borrow);
      if (find === -1) {
        console.log("Không có sách này trong kho - BTTH.js:37");
      } else {
        books.splice(find, 1);
        console.log(`Đã cho mượn sách ${borrow} - BTTH.js:40`);
      }
      break;

    case 4:
      let upDate = prompt("Nhập tên sách cũ cần sửa");
      let findOne = books.indexOf(upDate);
      if (findOne === -1) {
        console.log("Không có sách này trong kho - BTTH.js:48");
      } else {
        let name = prompt("Nhập tên mới");
        books[findOne] = name;
        console.log("Cập nhật thành công - BTTH.js:52");
      }
      break;

    case 5:
      books.sort();
      console.log("Đã sắp xếp lại kệ sách - BTTH.js:58");
      break;

    case 0:
      console.log("Tạm biệt! - BTTH.js:62");
      break;
  }
} while (choice !== 0);
