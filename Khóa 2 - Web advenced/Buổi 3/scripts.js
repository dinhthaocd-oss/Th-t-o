// Các kiểu dữ liệu trong js:
// + Number là kiểu dữ liệu số, đối với js số nguyên và số thực đều được lưu dưới dạng number
// + String là kiểu dữ liệu chuỗi kí tự
// + Boolean là kiểu dữ liệu biểu diễn giá trị đúng sai
// + Undefined là kiểu dữ liệu chx đc gán giá trị
// + Null là kiểu dữ liệu đại diện cho giá trị rỗng hoặc không giá trị


// Một số kiểu number:
// + NaN: Đại giá trị ko phải số
// + infinite: đại diện cho vô cùng

// Các toán tử số học trong js:
//  + - * /
// Chia lấy du: %. VD: 8 % 3 = 6(dư 2) -> Hiển thị 2(lấy dư)

// Toán tử gán
// cú pháp let<variable> = value
let str = "15/11/2026 Chính thức xóa Tlaucher chuyển sang Freesm Laucher"

// Toán tử gán cộng: 
let a = 60
a += 7 // Tương tự a = a + 7
console.log(a) // Output 67

// Toán tử gán trừ: 
let b = 40
b -= 4 // tương tự b = b - 4
console.log(b) // Output 36


// Toán tử gán nhân: 
let c = 11
c *= 4 // tương tự c = c * 4
console.log(c) // Output 44


// Toán tử gán cộng: 
let d = 252
d /= 7 // tương tự d = d / 7
console.log(d) // Output 36


// Toán tử so sánh:
// == so sánh bằng bằng
// != so sánh khác nhau
// === so sánh cả giá trị và kiểu giữ liệu 2 biến
// !== kiểm tra xem giá trị và kiểu dữ liệu của 2 biến có khác nhau không?
// > lớn hơn
// < nhỏ hơn
// >= lớn hơn hoặc bằng
// <= nhỏ hơn hoặc bằng

// Toán tử so sánh
// && and (và)
// || or (hoặc)
// ! (khác)
// Mức độ ưu tiên từ lớn đến bé: ! , and , or 
console.log(true|| (false&&false))

// Câu điều kiện
hocsinh = prompt("Nhập độ ngoan của học sinh: ")
if (hocsinh == "ngoan"){
    consolel.log("Ngon luôn!")
}
else if(hocsinh == "hơi ngon"){
    console.log("Cũng được")
}
else{
    console.log("Học lại")
}


//BT1:
let scoope = prompt("Nhập số lượng muỗn kem mà bạn có: ")
if (scoope >= 5){
    console.log("Ăn nhanh lên, kem sắp tan chảy!")}
else if (scoope == 3){
    console.log("Kem sắp hết!")}
else if (scoope == 2){
    console.log("Lần một!")}
else if (scoope == 1){
    console.log("Lần hai!")}
else{
    console.log("Vẫn còn nhiều kem, hãy lấy thêm!")
}

// Các vòng lặp trong js: for loop, do while loop
// for loop
for(let i = 1; i<=50; i++){
    console.log(i)
}



// while (condition){}
// Vòng lặp while sẽ kiểm tra điều kiện mỗi lần lặp
// nếu điều kiện đúng -> thực thi
// nếu điều kiện sai -> kết thúc

let i = 1
while (i<=5){
    console.log(i)
    i++
}

// do while:
// giống với while, tuy nhiên vòng lặp này sẽ cho khối mã bên trong chạy trc, sau đó mới kiểm tra điều kiện

// BT1
console.log("B1")
let b1A = prompt("Nhập số thứ nhất: ")
let b1B = prompt("Nhập số thứ 2: ")
if (b1A > b1B){console.log(b1A)}
else if (b1A < b1B){console.log(b1B)}
else{console.log("Bằng nhau")}

// BT2
console.log("B2")
let b2A = prompt("Nhập số thứ nhất: ")
let b2B = prompt("Nhập số thứ hai: ")
let b2C = prompt("Nhập số thứ ba: ")
let b2 = b2A * b2B * b2C
if (b2 < 0){console.log("-")}
else{console.log("+")}

// BT3
console.log("B3")
for (i=0;i <= 15; i++){
    if (i%2==0){
        console.log(i," là chẵn")}
    else{
        console.log(i,"lẻ")}}