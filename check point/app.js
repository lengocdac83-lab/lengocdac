// Bước 2: Khai báo mảng cards lấy link từ file images.js
const cards = [
  { name: 'fries', img: IMAGE_LINKS.fries },
  { name: 'cheeseburger', img: IMAGE_LINKS.cheeseburger },
  { name: 'ice-cream', img: IMAGE_LINKS.iceCream },
  { name: 'pizza', img: IMAGE_LINKS.pizza },
  { name: 'milkshake', img: IMAGE_LINKS.milkshake },
  { name: 'hotdog', img: IMAGE_LINKS.hotdog },
  { name: 'fries', img: IMAGE_LINKS.fries },
  { name: 'cheeseburger', img: IMAGE_LINKS.cheeseburger },
  { name: 'ice-cream', img: IMAGE_LINKS.iceCream },
  { name: 'pizza', img: IMAGE_LINKS.pizza },
  { name: 'milkshake', img: IMAGE_LINKS.milkshake },
  { name: 'hotdog', img: IMAGE_LINKS.hotdog }
];

// Bước 3: Sắp xếp ngẫu nhiên mảng cards
cards.sort(() => 0.5 - Math.random());

const gridDisplay = document.querySelector('#grid');
const resultDisplay = document.querySelector('#result');

let cardsChosen = [];
let cardsChosenIds = [];
let cardsWon = [];

// Bước 4: Hiển thị các cards lên giao diện
function createBoard() {
  for (let i = 0; i < cards.length; i++) {
    const card = document.createElement('img');
    card.setAttribute('src', IMAGE_LINKS.blank); // Ảnh mặt úp
    card.setAttribute('data-id', i);
    card.addEventListener('click', flipCard);
    gridDisplay.appendChild(card);
  }
}

// Xử lý lật thẻ khi click
function flipCard() {
  const cardId = this.getAttribute('data-id');

  if (cardsChosenIds.includes(cardId) || cardsChosen.length === 2) {
    return;
  }

  cardsChosen.push(cards[cardId].name);
  cardsChosenIds.push(cardId);
  this.setAttribute('src', cards[cardId].img);

  if (cardsChosen.length === 2) {
    setTimeout(checkMatch, 500);
  }
}

// Bước 5: Kiểm tra 2 card được chọn có giống nhau không
function checkMatch() {
  const allCards = document.querySelectorAll('#grid img');
  const optionOneId = cardsChosenIds;
  const optionTwoId = cardsChosenIds;

  if (cardsChosen === cardsChosen) {
    alert('Chúc mừng! Bạn đã tìm thấy một cặp giống nhau!');
    allCards[optionOneId].style.visibility = 'hidden';
    allCards[optionTwoId].style.visibility = 'hidden';
    allCards[optionOneId].removeEventListener('click', flipCard);
    allCards[optionTwoId].removeEventListener('click', flipCard);
    cardsWon.push(cardsChosen);
  } else {
    alert('Rất tiếc, hai thẻ không giống nhau!');
    allCards[optionOneId].setAttribute('src', IMAGE_LINKS.blank);
    allCards[optionTwoId].setAttribute('src', IMAGE_LINKS.blank);
  }

  cardsChosen = [];
  cardsChosenIds = [];
  resultDisplay.textContent = cardsWon.length;

  if (cardsWon.length === cards.length / 2) {
    resultDisplay.textContent = cardsWon.length + ' - Bạn đã chiến thắng!';
  }
}

createBoard();
