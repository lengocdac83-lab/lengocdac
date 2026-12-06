// // // let diem = 10
// // // diem = 11

// // // // có 3 kiểu biến trong javascript: var, let, const
// // // // var: có thể khai báo lại và gán lại giá trị
// // // // let: có thể gán lại giá trị nhưng không thể khai báo lại
// // // // const: không thể khai báo lại và gán lại giá trị

// // // console.log(diem);


// // // var updateAt;
// // // var createAt;

// // // quy tắc đặt tên biến trong javascript:
// // // nên đặt tên biến theo kiểu camelCase. ví dụ: firtName, customerName, 

// // let firstName = "Lê";
// // let lastName = "Đắc";
// // let email = "lengocdac8386@gmail.com";
// // let createAt = "2021-06-12";
// // let updateAt = "2024-08-10";
// // let lop = " muoi a ba";
// // let favorite = "javascript";
// // console.log(firstName, lastName, email, createAt, updateAt, lop, favorite);

// let firtName = "Lê";
// let lastName = "Đắc";
// //cộng chuỗi
// let fullName = firtName + " " + lastName;
// console.log(fullName);
// // tìm số ký tự trong chuỗi
// console.log(fullName.length);
// let data = " điện thoại của tôi là iphone 14 pro max";
// let subdata = data.split(" ");
// console.log(subdata);

// let data1 = "điện thoại của tôi là iphone 14 pro max";
// let uppercase = data1.toUpperCase();
// console.log(uppercase);
// let lowercase = data1.toLowerCase();
// console.log(lowercase);

// let test = "                 hello   world                        ";
// let trimmmedTest = test.trim();
// console.log(trimmmedTest);

let text = "điện thoại của tôi là iphone"; 

let subText = text.split(" "); 
console.log(subText)
let result1 = "";
for (let i = 0; i < subText.length; i++) {
    let word = subText[i];
    console.log(word)
    let bien = word.split("")
//     let uppercaseWord = word[0].toUpperCase() + word.slice(1); 
    console.log(bien)

    let uppercaseWord = bien[0].toUpperCase()
    console.log(bien)
    let wordResult = uppercaseWord
    for (let i = 1; i <bien.length; i++){
        wordResult = wordResult + bien[i]
    }
    console.log(wordResult)
    result1 = result1 + " " + wordResult

//     if (result1 = "") {
//         result1 = uppercaseWord;
//     } else {
//         result1 = result1 + " " + uppercaseWord;
//     }
}
console.log(result1)
// console.log(result1); 
