// BT1
console.log("B1")
let b1A = prompt("B1:Nhập số thứ nhất: ")
let b1B = prompt("B1:Nhập số thứ 2: ")
if (b1A > b1B){console.log(b1A)}
else if (b1A < b1B){console.log(b1B)}
else{console.log("Bằng nhau")}

// BT2
console.log("B2")
let b2A = prompt("B2:Nhập số thứ nhất: ")
let b2B = prompt("B2:Nhập số thứ hai: ")
let b2C = prompt("B2:Nhập số thứ ba: ")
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