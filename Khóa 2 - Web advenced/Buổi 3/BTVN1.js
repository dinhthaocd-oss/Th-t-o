do{
    var a = prompt("Nhập số nguyên dương a: ")
}while(a , 0)
let s1 = 0
let s2 = 0
for (var i = 0; i <= a; i++){
    if (i % 2 == 0){
        s1 += i
    }
    else {s2 += i}
}
console.log(s1)
console.log(s2)