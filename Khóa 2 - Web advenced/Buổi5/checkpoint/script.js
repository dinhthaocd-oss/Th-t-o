let my_array = [1,2,3,"Mày bị gay",true,null,3, 6,7, "đức"];
// index :      0 1 2       3        4   5   6  7 8   9              

// 1 cách tạo array khác
let arr = new Array(1,2,3);
// arr = [1,2,3]


// Những hàm dùng để thao tác với mảng:
// push() dùng để thêm phần tử vào cuối mảng. VD:
arr.push(36);

// pop() dùng để xóa phần tử cuối mảng. VD:
arr.pop(36);

// unshift()
// Input: Phần tử hoặc các phần tử muốn thêm vào đầu mảng.
// Truyền vào: Một hoặc nhiều giá trị, cách nhau bằng dấu phẩy.
// Output: Độ dài mới của mảng. Mảng ban đầu cũng bị thay đổi.
//
// Ví dụ:
let animals = ["mèo", "chó"];
let newLength = animals.unshift("thỏ", "voi");

console.log(animals);   // ["thỏ", "voi", "mèo", "chó"]
console.log(newLength); // 4


// shift()
// Input: Không cần truyền dữ liệu vào.
// Output: Phần tử bị xóa ở đầu mảng. Mảng ban đầu bị thay đổi.
// Nếu mảng rỗng, kết quả là undefined.
//
// Ví dụ:
let fruits = ["cam", "táo", "chuối"];
let removedFruit = fruits.shift();

console.log(removedFruit); // "cam"
console.log(fruits);       // ["táo", "chuối"]


// length
// Input: Mảng cần kiểm tra độ dài.
// Truyền vào: Không có; length là thuộc tính, không phải hàm nên không có ().
// Output: Số lượng phần tử trong mảng.
//
// Ví dụ:
let scores = [8, 9, 7];
console.log(scores.length); // 3


// indexOf()
// Input: Giá trị cần tìm trong mảng.
// Truyền vào: Giá trị cần tìm; có thể truyền thêm vị trí bắt đầu tìm.
// Output: Vị trí đầu tiên tìm thấy (bắt đầu đếm từ 0).
// Nếu không tìm thấy, kết quả là -1.
//
// Ví dụ:
let colors = ["đỏ", "xanh", "vàng", "xanh"];
console.log(colors.indexOf("xanh"));    // 1
console.log(colors.indexOf("xanh", 2)); // 3
console.log(colors.indexOf("tím"));     // -1


// splice()
// Input: Vị trí bắt đầu và số phần tử cần xóa; có thể thêm các phần tử mới.
// Truyền vào:
//   1. start: vị trí bắt đầu
//   2. deleteCount: số phần tử cần xóa
//   3. item1, item2, ...: các phần tử muốn chèn vào
// Output: Mảng gồm các phần tử bị xóa. Mảng ban đầu bị thay đổi.
//
// Ví dụ xóa:
let letters = ["a", "b", "c", "d"];
let removedLetters = letters.splice(1, 2);

console.log(letters);        // ["a", "d"]
console.log(removedLetters); // ["b", "c"]

// Ví dụ thay thế: xóa 1 phần tử từ vị trí 1 rồi chèn "x"
let letters2 = ["a", "b", "c"];
letters2.splice(1, 1, "x");
console.log(letters2); // ["a", "x", "c"]

// Ví dụ chèn: xóa 0 phần tử từ vị trí 1 rồi chèn "x"
let letters3 = ["a", "b", "c"];
letters3.splice(1, 0, "x");
console.log(letters3); // ["a", "x", "b", "c"]


// join()
// Input: Mảng cần chuyển thành chuỗi.
// Truyền vào: Ký tự hoặc chuỗi dùng để ngăn cách các phần tử; nếu bỏ qua thì mặc định là dấu phẩy.
// Output: Một chuỗi mới. Mảng ban đầu không bị thay đổi.
//
// Ví dụ:
let words = ["Học", "JavaScript", "vui"];
console.log(words.join(" ")); // "Học JavaScript vui"
console.log(words.join("-")); // "Học-JavaScript-vui"


// sort()
// Input: Mảng cần sắp xếp.
// Truyền vào: Có thể không truyền gì để sắp xếp theo thứ tự mặc định,
// hoặc truyền một hàm so sánh để sắp xếp theo ý muốn.
// Output: Mảng đã sắp xếp. Mảng ban đầu bị thay đổi.
//
// Ví dụ sắp xếp chữ:
let names = ["Lan", "An", "Minh"];
names.sort();
console.log(names); // ["An", "Lan", "Minh"]

// Ví dụ sắp xếp số từ nhỏ đến lớn:
let numbers = [20, 3, 100, 8];
numbers.sort((a, b) => a - b);
console.log(numbers); // [3, 8, 20, 100]\


// OBJECt chứa Toàn bộ thông tin 
let DinhTrung = {
    name: "Đình Trung",
    age: 12,
    hobby: "rubik",
    job: "students",
    dia_chi: "Hanoi",
    school: "Chu Van An"
}

console.log(DinhTrung.name)

// Các phương thức phổ biến của 1 object
// Lấy danh sách của các tất cả keyss
console.log(Object.keys(DinhTrung))
// Lấy sdanh sách của các tất cả value
console.log(Object.values(DinhTrung))
// Lấy sdanh sách của các cặp value
console.log(Object.entries(DinhTrung))
// Ktra xem object có chứa keys hay ko
console.log(DinhTrung.hobby("rubik"))