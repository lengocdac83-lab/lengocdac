// Tệp chứa toàn bộ dữ liệu hình ảnh dưới dạng Data URI (không cần mạng vẫn chạy được)
const IMAGE_LINKS = {
  // Ảnh mặt úp sọc cầu vồng giống đề bài
  blank: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%238a2be2'/><stop offset='20%' stop-color='%23007bff'/><stop offset='40%' stop-color='%2328a745'/><stop offset='60%' stop-color='%23ffc107'/><stop offset='80%' stop-color='%23fd7e14'/><stop offset='100%' stop-color='%23dc3545'/></linearGradient></defs><rect width='100' height='100' fill='url(%23g)'/></svg>",
  
  // 6 ảnh mặt ngửa tương ứng với 6 món ăn
  fries: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Ls7rJ08vGpWemPurw8lEMnx3KxIXhEajHlTnr4rCSWxHQby291o7Jcrb&s=10",
  cheeseburger: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f8d7da'/><text x='50' y='65' font-size='55' text-anchor='middle'>🍔</text></svg>",
  iceCream: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23d1ecf1'/><text x='50' y='65' font-size='55' text-anchor='middle'>🍦</text></svg>",
  pizza: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ffeeba'/><text x='50' y='65' font-size='55' text-anchor='middle'>🍕</text></svg>",
  milkshake: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23e2d9f3'/><text x='50' y='65' font-size='55' text-anchor='middle'>🥤</text></svg>",
  hotdog: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23d4edda'/><text x='50' y='65' font-size='55' text-anchor='middle'>🌭</text></svg>"
};
