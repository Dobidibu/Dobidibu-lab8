// Демонстрационные фильтры, поиск и корзина для практической работы.
const filterButtons = document.querySelectorAll('.category-btn');
const dishItems = [...document.querySelectorAll('.dish-item')];
const searchInput = document.getElementById('dishSearch');
const noResults = document.getElementById('noResults');
let activeFilter = 'all';
function filterDishes() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru');
  let visible = 0;
  dishItems.forEach(item => {
    const matchesCategory = activeFilter === 'all' || item.dataset.category === activeFilter;
    const matchesQuery = item.dataset.name.toLocaleLowerCase('ru').includes(query);
    item.classList.toggle('d-none', !(matchesCategory && matchesQuery));
    if (matchesCategory && matchesQuery) visible++;
  });
  noResults.classList.toggle('d-none', visible > 0);
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  filterDishes();
}));
searchInput.addEventListener('input', filterDishes);

const cart = new Map([
  ['Пицца Маргарита', { price: 549, quantity: 1 }],
  ['Ролл Филадельфия', { price: 599, quantity: 1 }]
]);
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const rub = value => `${value.toLocaleString('ru-RU')} ₽`;
function renderCart() {
  cartItems.innerHTML = '';
  let total = 0, count = 0;
  cart.forEach((item, name) => {
    total += item.price * item.quantity;
    count += item.quantity;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between gap-2';
    const title = document.createElement('span');
    title.textContent = `${name} × ${item.quantity}`;
    const price = document.createElement('strong');
    price.textContent = rub(item.price * item.quantity);
    li.append(title, price);
    cartItems.append(li);
  });
  if (!count) {
    const li = document.createElement('li');
    li.className = 'list-group-item text-muted';
    li.textContent = 'Корзина пока пуста';
    cartItems.append(li);
  }
  cartTotal.textContent = rub(total);
  cartCount.textContent = count;
}
document.querySelectorAll('.btn-add').forEach(button => button.addEventListener('click', () => {
  const name = button.dataset.name;
  const price = Number(button.dataset.price);
  const current = cart.get(name) || { price, quantity: 0 };
  current.quantity++;
  cart.set(name, current);
  renderCart();
  button.textContent = 'Добавлено ✓';
  setTimeout(() => { button.textContent = '+ Добавить'; }, 900);
}));


// Демонстрационное заполнение адреса доставки в шапке.
const saveAddressButton = document.getElementById('saveAddress');
if (saveAddressButton) {
  saveAddressButton.addEventListener('click', () => {
    const input = document.getElementById('deliveryAddressInput');
    const label = document.getElementById('headerAddressText');
    const address = input.value.trim();
    if (address && label) label.textContent = address;
  });
}
