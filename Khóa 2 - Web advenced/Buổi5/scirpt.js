

/* Hàm Js
 * cú pháp: function FnName(Params) {Code}
 * Sử dụng:
 * - Params: là những biến đại diện
 * - agrus: Giá trị thực tế
 * 
 */  
function calc_gpa(math, bio, phy) {
    sum = math + bio + phy
    sum /= 3
    return sum
}

calc_gpa(9,6,7)

// Hàm không có giá trị trả về
function greeting(firstname, lastname){
    console.log('Name is',firstname,lastname)
}

// Hàm có giá trị trả về
function average(a,b,c,d){
    ave = (a+b+c+d)/4;
    return ave;
    // có thể viết ntn : return (a+b+c+d)/4;
}

calc1 = average(4,9,8,6) // Hàm có giá trị trả về nên cho vào biến
console.log(calc1)


// declare function (đầy đủ tên)
function sum(a,b,c){
    return a + b + c
} 
console.log(sum)
// anonymous function (ko đầy đủ )
tinh2 = function sum(a,b,c){
    return a + b + c
}
console.log(tinh2)
// allow fnction
tinh3 = (a,b,c) => {return a + b + c}
console.log(tinh3)

arr = [3,6,7,4,7,8,4,3,6,23]
arr_dup = arr.map(x => x*2)

// lưu giữ giá trị vào Local Storge 