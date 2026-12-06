function runProgram() {
  // Ý 1: Khai báo biến String và thực hiện nối chuỗi, cắt chuỗi, tìm độ dài
  let baseString = "Học lập trình JavaScript";
  let concatenatedString = baseString + " thật thú vị!"; // Nối chuỗi
  let subStringResult = baseString.substring(4, 13); // Cắt chuỗi ("lập trình")
  let baseLength = baseString.length; // Tìm độ dài chuỗi

  // Ý 2: Nhập vào một chuỗi từ người dùng và in ra chuỗi đã in hoa
  let userInputString = prompt("2. Nhập vào một chuỗi bất kỳ:") || "Chưa nhập chuỗi";
  let upperCaseString = userInputString.toUpperCase();

  // Ý 3: Khai báo biến tên (String) và tuổi (Number), in thông báo
  let userName = "Minh Anh";
  let userAge = 20;
  let introMessage = `Tên bạn là ${userName} và bạn ${userAge} tuổi.`;

  // Ý 4: Nhận vào một câu từ người dùng, đếm số ký tự và in ra độ dài
  let userSentence = prompt("4. Nhập vào một câu bất kỳ để đếm số ký tự:") || "";
  let sentenceLength = userSentence.length;

  // Hiển thị toàn bộ kết quả ra màn hình HTML
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = `
    <p>
      <strong>1. Thao tác chuỗi mẫu ("${baseString}"):</strong><br>
      - Nối chuỗi: ${concatenatedString}<br>
      - Cắt chuỗi (vị trí 4 đến 13): "${subStringResult}"<br>
      - Độ dài chuỗi gốc: ${baseLength} ký tự
    </p>
    <p>
      <strong>2. Chuỗi người dùng nhập (in hoa):</strong><br>
      ${upperCaseString}
    </p>
    <p>
      <strong>3. Thông tin cá nhân:</strong><br>
      ${introMessage}
    </p>
    <p>
      <strong>4. Đếm ký tự trong câu:</strong><br>
      Câu đã nhập: "${userSentence}"<br>
      Độ dài của câu: <strong>${sentenceLength}</strong> ký tự
    </p>
  `;
}

// Chạy chương trình ngay khi mở trang và khi bấm nút
document.getElementById("runBtn").addEventListener("click", runProgram);
runProgram();
