const form = document.getElementById("product-form");
const tbody = document.getElementById("product-tbody");

const ma = document.getElementById("product-code");
const ten = document.getElementById("product-name");
const gia = document.getElementById("product-price");

let danhSach = [];
let viTriSua = -1;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let maSP = ma.value.trim();
  let tenSP = ten.value.trim();
  let giaSP = gia.value.trim();

  if (maSP === "" || tenSP === "" || giaSP === "") {
    alert("Không được để trống");
    return;
  }

  if (giaSP <= 0) {
    alert("Giá phải lớn hơn 0");
    return;
  }

  let sanPham = {
    ma: maSP,
    ten: tenSP,
    gia: giaSP
  };

  if (viTriSua === -1) {
    danhSach.push(sanPham);
  } else {
    danhSach[viTriSua] = sanPham;
    viTriSua = -1;
  }

  form.reset();
  hienThi();
});

function hienThi() {
  tbody.innerHTML = "";

  for (let i = 0; i < danhSach.length; i++) {
    let sp = danhSach[i];

    let row = `
      <tr>
        <td>${i + 1}</td>
        <td>${sp.ma}</td>
        <td>${sp.ten}</td>
        <td>${sp.gia}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="sua(${i})">Sửa</button>
            <button class="btn-delete" onclick="xoa(${i})">Xóa</button>
          </div>
        </td>
      </tr>
    `;

    tbody.innerHTML += row;
  }
}

function xoa(index) {
  let check = confirm("Bạn có chắc muốn xóa không?");

  if (check) {
    danhSach.splice(index, 1);
    hienThi();
  }
}

function sua(index) {
  let sp = danhSach[index];

  ma.value = sp.ma;
  ten.value = sp.ten;
  gia.value = sp.gia;

  viTriSua = index;
}