let booksId = [];
let booksName = [];
let booksStatus = [];

let check = parseInt(
  prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay? "),
);
if (!isNaN(check) && check > 0) {
  for (let i = 0; i < check; i++) {
    let id = prompt(`Nhập mã cuốn sách thứ ${i + 1}`);
    let name = prompt(`Nhập tên cuốn sách thứ ${i + 1}`);
    let status = prompt(`Nhập tình trạng ban đầu
        1 → "Hỏng nhẹ"
        2 → "Hỏng nặng" 
        3 → "Cần sửa gấp"`);
    let lishStatus = "";
    if (status === "1") {
      lishStatus = "Hỏng nhẹ";
    } else if (status === "2") {
      lishStatus = "Hỏng nặng";
    } else if (status === "3") {
      lishStatus = "Cần sửa gấp";
    } else {
      alert(`Chỉ chọn 1, 2 hoặc 3`);
    }

    booksId.push(id);
    booksName.push(name);
    booksStatus.push(lishStatus);
  }
  console.log(`Danh sách hiện tại(${check} cuốn) - BTVN4.js:31`);
  for (let j = 0; j < booksId.length; j++) {
    console.log(
      `Mã: ${booksId[j]} - Tên: ${booksName[j]} - Tình trạng: ${booksStatus[j]}`,
    );
  }

  let user = "";
  while (user !== "0") {
    user = prompt(`BẠN MUỐN LÀM GÌ?
      1: Sửa tình trạng sách
      2: Loại bỏ sách
      0: Kết thúc`);
    switch (user) {
      case "1":
        let edit = prompt("Nhập mã sách cần sửa:");
        let foundIndex = -1;
        for (let i = 0; i < booksId.length; i++) {
          if (booksId[i] === edit) {
            foundIndex = i;
            break;
          }
        }
        if (foundIndex !== -1) {
          let newStatus = prompt(`Chọn tình trạng mới
            1: Hỏng nhẹ
            2: Hỏng nặng
            3: Cần sửa gấp
            4: Đã sửa xong
            5: Loại bỏ`);
          if (newStatus === "1") {
            booksStatus[foundIndex] = "Hỏng nhẹ";
          } else if (newStatus === "2") {
            booksStatus[foundIndex] = "Hỏng nặng";
          } else if (newStatus === "3") {
            booksStatus[foundIndex] = "Cần sửa gấp";
          } else if (newStatus === "4") {
            booksStatus[foundIndex] = "Đã sửa xong";
          } else if (newStatus === "5") {
            booksStatus[foundIndex] = "Loại bỏ";
          } else {
            alert("Lựa chọn không hợp lệ!");
          }
        } else {
          alert("Không tìm thấy mã sách!");
        }
        break;

      case "2":
        let deleteId = prompt("Nhập mã sách cần xóa:");
        let deleteIndex = -1;
        for (let i = 0; i < booksId.length; i++) {
          if (booksId[i] === deleteId) {
            deleteIndex = i;
            break;
          }
        }

        if (deleteIndex !== -1) {
          booksId.splice(deleteIndex, 1);
          booksName.splice(deleteIndex, 1);
          booksStatus.splice(deleteIndex, 1);
          alert("Xóa thành công!");
        } else {
          alert("Không tìm thấy mã sách!");
        }
        break;

      case "0":
        let countDone = 0,
          countRemoved = 0;
        for (let s of booksStatus) {
          if (s === "Đã sửa xong") {
            countDone++;
          }
          if (s === "Loại bỏ") {
            countRemoved++;
          }
        }

        console.log("\n========== BÁO CÁO CUỐI ========== - BTVN4.js:111");
        console.log(`Tổng số sách còn lại: ${booksId.length} - BTVN4.js:112`);
        console.log(`Số sách đã sửa xong: ${countDone} - BTVN4.js:113`);
        console.log(`Số sách bị loại bỏ: ${countRemoved} - BTVN4.js:114`);
        break;

      default:
        alert("Vui lòng chọn từ 0 đến 2!");
        break;
    }
    let countDone = 0,
      countRemoved = 0;
    for (let s of booksStatus) {
      if (s === "Đã sửa xong") countDone++;
      if (s === "Loại bỏ") countRemoved++;
    }

    console.log("\n========== BÁO CÁO CUỐI ========== - BTVN4.js:127");
    console.log(`Tổng số sách còn lại: ${booksId.length} - BTVN4.js:128`);
    console.log(`Số sách đã sửa xong: ${countDone} - BTVN4.js:129`);
    console.log(`Số sách bị loại bỏ: ${countRemoved} - BTVN4.js:130`);
  }
} else {
  alert(`Vui lòng nhập một số hợp lệ!`);
}
