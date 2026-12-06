//Thay đổi nội dung = text content
const tenLop = document.getElementById("ten-lop")
tenLop.textContent = "JSA 22"

const text = document.getElementsByClassName("text")
text.textContent = "Trung dz"

const Pragraghs = document.getElementsByTagName("p")
Pragraghs[0].style.color = "red"
Pragraghs[1].style.color = "blue"

const firstText = document.querySelector(".text")
firstText.style.fontWeight = "bold"

// thay đổi nội dung bằng inner HTML
const message = document.getElementById("Message");
message.innerHTML = "<strong>Nội Dung mới</strong>"

//Thay đổi style
message.style.color = "blue"
message.style.fontSize = "20"