const tenlop = document.getElementById("tenlop");
tenlop.textContent = "JSA 22";


const text = document.getElementByClassName("text");
text[0].textContent = "Duc";

const paragraphs = document.getElementsByTagName("p");
paragraphs[0].style.color = "red";
paragraphs[1].style.color = "blue";
paragraphs[2].style.color = "green";

const fistText = document.querySelector(".text");
firstText.style.fontWeight = "bold";

//Thay đổi nội dung bằng innerHTML
const message = document.getElementById("message");
message.innerHTML = "<h1>Nội dung mới</h1>";

//Thay đổi style
message.style.color = "blue";
message.style.fontSize = "20px";