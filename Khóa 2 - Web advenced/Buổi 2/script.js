var diem = 10;
diem = 11;

// có 3 biến quan trọng trong javascript: var, var, const
// let:có thể khai báo lại và gán lại giá trị
// var: ko thể khai báo lại và gán lại giá trị
// const: ko thể gán lại giá trị

console.log(diem)
var upadateAt = "16:36:59 - 8/11/2026"

// Quy tắc đặt tên biến trong javascripts:
// Nên đặt tên theo quy tắc camelCase. VD: firstName, customeName, aiHoi,...

// LT:1

var email = "dinhthaocd@gmail.com"
var sinhNhat = "27/10/2014<SNVV>"
var creatAt = "8//11/2026"
var hobby = "Rubik"
console.log(email, sinhNhat, creatAt, hobby);

// HỌC:
var firstName = "Trịnh"
var lastName ="Đình Trung"
var fullName = firstName + " " + lastName
// Cộng/Kết hợp 2 chuỗi và với nhau
console.log(fullName.length)
// Đếm số ki tự trong chuỗi
// Bắt đầu từ 1

// Phân tách chuỗi -> Danh sách
var dataThietBi = "Điện thoại, Máy tính, Đồng Hồ, Tivi"
var subdata = dataThietBi.split(", ")
console.log(subdata)
// Nối chuỗi ( nếu ko thểm khoảng cách thì mặc định là dấu phẩy)
console.log(subdata.join(" "))

var dataString = "Wrm 11 20M Ballcore UV"
var upperCase = dataString.toUpperCase()//Viết hoa toàn bộ các chữ cái
console.log(upperCase)
var lowerCase = dataString.toLowerCase()//Viết thường toàn bộ các chữ cái
console.log(lowerCase)

var text = "Quỷ Bí Chi Chủ"
var trimmedText = text.trim()//Loại bỏ khoảng cách bên trong string
console.log(trimmedText)

//LT 2
var chamNgonTach;
var chamNgon = "Thanh sơn lạc nhật, thu nguyệt xuân phong. Quả nhiên sáng sớm tóc đen chiều thành tuyết trắng, thị phi thành bại quay đầu lại như không."
for (i = 0; i < chamNgon.length; i++)
    for (a = 0; a < chamNgon.length[i]; a++)
        chamNgonTach[i[0]].toUpperCase()
var chamNgon = chamNgonTach.join("")
console.log(chamNgon)