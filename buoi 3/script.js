// // //các kiểu dữ liệu trong js
// // //number là dữ liệu kiểu số ,đối với js thì số nguyên và số thực đều là number
// // //string là dữ liệu kiểu chuỗi
// // //boolean là dữ liệu kiểu logic true/false
// // //undefined là dữ liệu chưa được định nghĩa
// // //null là dữ liệu rỗng
// // //object là dữ liệu kiểu đối tượng
// // //array là dữ liệu kiểu mảng
// // //symbol là dữ liệu kiểu ký hiệu

// // //các toán tử trong js
// // //toán tử số học: +, -, *, /, %
// // //chia lấy dư % :ví dụ 8/3 = 2 dư 2 => 8%3 = 2(lấy dư)

// // //toán tử toán 
// // //cú pháp let<variable_name> = <value>;
// // let str = "đây là chuỗi";

// // //toán tử gán cộng
// // let a=10;
// // a += 4//tương đương a=a+4
// // console.log(a);

// // //toán tử gán trừ 
// // let a1=10;
// // a1 -= 4//tương đương a1=a1-4
// // console.log(a1);

// // //toán tử gán nhân
// // let a2=10;
// // a2 *= 4//tương đương a2=a2*4
// // console.log(a2);

// // //toán tử gán chia
// // let a3=10;
// // a3 /= 4//tương đương a3=a3/4
// // console.log(a3);

// // // toán tử so sánh
// // // == so sánh bằng
// // // != so sánh khác
// // // === so sánh cả giá trị và kiểu dữ liệu của 2 biến
// // // !== kiểm tra xem giá trị và kiểu dữ liệu của 2 biến có khác nhau ?
// // // > lớn hơn
// // // < nhỏ hơn


// // // toán tử so sánh
// // // $$ and (và)
// // // || or (hoặc)
// // // ! (khác)
// // // Mức độ ưu tiên từ lớn đến bé: !, and, or
// // console.log(true || (false $$ false));

// // //câu điều kiện
// // if (hocsinh == "ngoan") {
// //     console.log("cho kẹo");
// // } else if (hocsinh == "nghịch") {
// //     console.log("không cho kẹo");
// // } else {
// //     console.log("nửa cái kẹo");
// // }
// let scoop = 4;

// if (scoop >= 5) {
//     console.log("Ăn nhanh lên, kem sắp tan chảy!");
// } else if (scoop === 3) {
//     console.log("Kem sắp hết!");
// } else if (scoop === 2) {
//     console.log("Lần một!");
// } else if (scoop === 1) {
//     console.log("Lần hai!");
// } else if (scoop === 0) {
//     console.log("Hết rồi!");
// } else {
//     console.log("Vẫn còn nhiều kem, hãy đến lấy thêm!");
// }

// //các vòng lặp trong js:for loop, while loop, do while loop
// //for loop
// for (let i = 1; i < 10; i++) {
//     console.log(i);
// }
// //vòng lặp này sẽ lặp từ i=1 đến i<10, mỗi lần lặp i sẽ tăng lên 1 đơn vị
// //mỗi vòng lặp i sẽ tăng lên 1 đơn vị


// //while (condition) {
// //}
// //vòng lặp while sẽ kiểm tra điều kiện mỗi lần lặp
// //nếu điều kiện đúng thì vòng lặp sẽ tiếp tục lặp
// //nếu điều kiện sai thì vòng lặp sẽ dừng lại

// let i=1;
// while (i<=5) {
//     console.log(i);
//     i++;
// }


// let a = 5
// let b = 8
// if (a > b){
//     console.log(b, "lớn hơn")

// }
// else{
//     console.log(a, "lớn hơn")
// }

// let a = 3
// let b = -7
// let c = 2
// let d = a * b * c
// if (d < 0){
//     console.log("-")
// }
// else{
//     console.log("+")
// }

for (let i = 0; i < 16; i++) {
    console.log(i);
if (i % 2 == 0){
    console.log(i, "là số chẵn")

}
else{
    console.log(i, " là số lẻ")
}
}