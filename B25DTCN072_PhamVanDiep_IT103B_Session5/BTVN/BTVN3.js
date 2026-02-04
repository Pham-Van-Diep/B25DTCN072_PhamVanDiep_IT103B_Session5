let booksId = [];
let booksName = [];
let inventoryQuantity = [];

let additional = parseInt(
  prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay? "),
);

if (!isNaN(additional)) {
  for (let i = 0; i < additional; i++) {
    let id = prompt(`Nhập mã sách thứ ${i + 1} (không được để trống):`);
    let name = prompt(`Nhập tên sách thứ ${i + 1} (không được để trống):`);
    let quantity = parseInt(
      prompt(`Nhập số lượng tồn kho hiện tại cho ${name} (≥ 0):`),
    );

    booksId.push(id);
    booksName.push(name);
    inventoryQuantity.push(quantity);
  }

  console.log(
    `\n Danh sách sách cần xem xét bổ sung (${booksId.length} loại) - BTVN3.js:22`,
  );
  for (let j = 0; j < booksId.length; j++) {
    console.log(
      `${j + 1}. Mã: ${booksId[j]}  Tên: ${booksName[j]}  Còn: ${inventoryQuantity[j]} bản`,
    );
  }

  let lowStockCount = 0;
  let outOfStock = [];

  for (let n = 0; n < inventoryQuantity.length; n++) {
    if (inventoryQuantity[n] <= 5) {
      lowStockCount++;
    }
    if (inventoryQuantity[n] === 0) {
      outOfStock.push(booksId[n]);
    }
  }

  console.log(
    `Số sách có tồn kho ≤ 5 bản: ${lowStockCount} loại - BTVN3.js:41`,
  );
  let status;
  if (outOfStock.length > 0) {
    status = outOfStock.join(", ");
  } else {
    status = "Không có";
  }
  console.log(`Các mã sách đã hết hàng (0 bản): ${status} - BTVN3.js:48`);
} else {
  console.log("Vui lòng nhập một số hợp lệ! - BTVN3.js:50");
}
