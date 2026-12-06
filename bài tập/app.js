const profileForm = document.getElementById("profileForm");

// Các ô input
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const avatarInput = document.getElementById("avatar");

// Các phần tử hiển thị
const displayAvatar = document.getElementById("displayAvatar");
const displayName = document.getElementById("displayName");
const displayEmail = document.getElementById("displayEmail");
const displayPhone = document.getElementById("displayPhone");
const displayAddress = document.getElementById("displayAddress");

// Hàm tải dữ liệu từ localStorage và hiển thị lên giao diện + điền sẵn vào form để tiện cập nhật
function loadProfile() {
  const savedData = localStorage.getItem("userProfile");
  if (!savedData) return;

  const profile = JSON.parse(savedData);

  // Hiển thị lên thẻ hồ sơ
  displayName.textContent = profile.name;
  displayEmail.textContent = profile.email;
  displayPhone.textContent = profile.phone;
  displayAddress.textContent = profile.address;
  displayAvatar.src = profile.avatar;

  // Điền sẵn dữ liệu cũ vào các ô input để người dùng dễ dàng chỉnh sửa/cập nhật
  nameInput.value = profile.name;
  emailInput.value = profile.email;
  phoneInput.value = profile.phone;
  addressInput.value = profile.address;
  avatarInput.value = profile.avatar;
}

// Chạy hàm ngay khi mở trang
loadProfile();

// Xử lý khi người dùng nhấn nút Lưu / Cập nhật hồ sơ
profileForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Gom toàn bộ thông tin thành 1 Object
  const profileData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    address: addressInput.value.trim(),
    avatar: avatarInput.value.trim()
  };

  // Chuyển Object thành chuỗi JSON và lưu vào localStorage
  localStorage.setItem("userProfile", JSON.stringify(profileData));

  // Cập nhật lại giao diện ngay lập tức
  loadProfile();
  alert("Đã lưu thông tin hồ sơ thành công!");
});
