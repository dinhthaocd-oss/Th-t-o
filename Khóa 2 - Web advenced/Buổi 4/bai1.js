// Tạo mảng users, mỗi user có id và tên
let users = [
  { id: 1, ten: "An" },
  { id: 2, ten: "Binh" },
  { id: 3, ten: "Chi" }
];

// Thêm một object mới vào mảng
users.push({ id: 4, ten: "Dung" });

// Cập nhật tên của user dựa trên id
function capNhatTen(id, tenMoi) {
  let user = users.find(function (u) {
    return u.id === id;
  });
  if (user) {
    user.ten = tenMoi;
  }
}
capNhatTen(2, "Binh Moi");

// Xóa user khỏi mảng dựa trên id
function xoaUser(id) {
  users = users.filter(function (u) {
    return u.id !== id;
  });
}
xoaUser(3);

console.log(users);