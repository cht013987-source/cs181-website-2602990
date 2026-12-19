// ===== Menu cards =====
const menuGrid = document.querySelector('#menu-grid');
const menuStatus = document.querySelector('#menu-status');
let allItems = [];

const createCard = (item) => {
  const card = document.createElement('article');
  card.classList.add('card');

  const img = document.createElement('img');
  img.src = item.image;
  img.alt = `${item.name} from Crumb & Co. Bakery`;

  const body = document.createElement('div');
  body.classList.add('card-body');

  const title = document.createElement('h3');
  title.textContent = item.name;

  const description = document.createElement('p');
  description.textContent = item.description;

  const price = document.createElement('p');
  price.classList.add('price');
  price.textContent = `Rs. ${item.price}`;

  body.append(title, description, price);
  card.append(img, body);
  return card;
};

const showItems = (items) => {
  menuGrid.textContent = '';
  items.forEach((item) => {
    menuGrid.append(createCard(item));
  });
};

const loadItems = async () => {
  try {
    const response = await fetch('data/items.json');
    if (!response.ok) {
      throw new Error(`Could not load menu (status ${response.status})`);
    }
    allItems = await response.json();
    showItems(allItems);
  } catch (error) {
    console.error(error);
    menuStatus.textContent = 'Sorry, the menu could not be loaded right now.';
  }
};

if (menuGrid) {
  loadItems();
}

// ===== Search and category filter =====
const searchBox = document.querySelector('#search');
const filterButtons = document.querySelectorAll('.filter-btn');
let currentCategory = 'All';

const applyFilters = () => {
  const text = searchBox.value.trim().toLowerCase();

  const results = allItems.filter((item) => {
    const matchesCategory =
      currentCategory === 'All' || item.category === currentCategory;
    const matchesText =
      item.name.toLowerCase().includes(text) ||
      item.description.toLowerCase().includes(text);
    return matchesCategory && matchesText;
  });

  showItems(results);
  menuStatus.textContent =
    results.length === 0 ? 'No items match your search.' : '';
};

if (searchBox) {
  searchBox.addEventListener('input', applyFilters);

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      currentCategory = button.dataset.category;
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      applyFilters();
    });
  });
}

// ===== Mobile menu =====
const menuBtn = document.querySelector('#menu-btn');
const mainNav = document.querySelector('#main-nav');

if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

// ===== Dark mode saved in localStorage =====
const themeBtn = document.querySelector('#theme-btn');

const applyTheme = (isDark) => {
  document.body.classList.toggle('dark', isDark);
  if (themeBtn) {
    themeBtn.textContent = isDark ? 'Light mode' : 'Dark mode';
  }
};

try {
  applyTheme(localStorage.getItem('theme') === 'dark');
} catch (error) {
  applyTheme(false);
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark');
    applyTheme(isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (error) {
      // storage not available, the toggle still works for this visit
    }
  });
}
// Contact form validation
const contactForm = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const topic = contactForm.elements.topic.value;
    const message = contactForm.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formMessage.classList.remove('error', 'success');

    if (name === '' || email === '' || topic === '' || message === '') {
      event.preventDefault();
      formMessage.textContent = 'Please fill in all fields.';
      formMessage.classList.add('error');
    } else if (!emailPattern.test(email)) {
      event.preventDefault();
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.classList.add('error');
    } else {
      event.preventDefault();
      formMessage.textContent = `Thank you, ${name}! We will reply soon.`;
      formMessage.classList.add('success');
      contactForm.reset();
    }
  });
}
// Footer year
const yearSpan = document.querySelector('#year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Back to top button
const topBtn = document.createElement('button');
topBtn.type = 'button';
topBtn.id = 'top-btn';
topBtn.textContent = 'Top';
document.body.append(topBtn);

window.addEventListener('scroll', () => {
  topBtn.classList.toggle('show', window.scrollY > 300);
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});