// Массив карточек футболистов (замените URL на свои изображения)
const playerCards = [
    { id: 1, name: "Криштиану Роналду", image: "images/ronaldo.jpg" },
    { id: 2, name: "Лионель Месси", image: "images/messi.jpg" },
    { id: 3, name: "Неймар", image: "images/neymar.jpg" },
    { id: 4, name: "Килиан Мбаппе", image: "images/mbappe.jpg" },
    { id: 5, name: "Роберт Левандовски", image: "images/lewandowski.jpg" }
    // Добавьте сюда остальные карточки
];

// Коллекция пользователя (хранится в localStorage)
let userCollection = JSON.parse(localStorage.getItem('footballCollection')) || {};

// Элементы DOM
const getPlayerBtn = document.getElementById('getPlayerBtn');
const myCollectionBtn = document.getElementById('myCollectionBtn');
const backToGameBtn = document.getElementById('backToGameBtn');
const cardDisplay = document.getElementById('cardDisplay');
const collectionGrid = document.getElementById('collectionGrid');
const gameArea = document.getElementById('gameArea');
const collectionArea = document.getElementById('collectionArea');

// Функция для получения случайной карточки
function getRandomPlayerCard() {
    const randomIndex = Math.floor(Math.random() * playerCards.length);
    return playerCards[randomIndex];
}

// Функция для отображения карточки
function displayPlayerCard(card) {
    cardDisplay.innerHTML = `
        <div class="player-card">
            <img src="${card.image}" alt="${card.name}">
            <div class="player-name">${card.name}</div>
        </div>
    `;
}

// Функция для добавления карточки в коллекцию
function addToCollection(card) {
    if (!userCollection[card.id]) {
        userCollection[card.id] = {
            ...card,
            count: 1
        };
    } else {
        userCollection[card.id].count++;
    }
    
    // Сохраняем в localStorage
    localStorage.setItem('footballCollection', JSON.stringify(userCollection));
}

// Функция для отображения коллекции
function displayCollection() {
    collectionGrid.innerHTML
