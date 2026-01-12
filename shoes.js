// ===== GLOBAL STATE =====
let cartCount = 0;

// ===== ELEMENTS =====
const cartBtn = document.querySelector(".header-right .text-btn:last-child");
const searchBtn = document.querySelector(".header-right .text-btn:first-child");
const productCards = document.querySelectorAll(".product-card");
const primaryButtons = document.querySelectorAll(".primary-btn");
const navLinks = document.querySelectorAll(".nav a");

// ===== CART FUNCTION =====
function updateCart() {
  cartCount++;
  cartBtn.textContent = `My Cart (${cartCount})`;
}

// ===== PRODUCT CARD CLICK =====
productCards.forEach(card => {
  card.addEventListener("click", () => {
    updateCart();
    alert("Item added to cart!");
  });
});

// ===== SEARCH BUTTON =====
searchBtn.addEventListener("click", () => {
  const query = prompt("Search for shoes:");
  if (query) {
    alert(`Searching for: ${query}`);
  }
});

// ===== PRIMARY BUTTONS =====
primaryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const action = button.textContent.trim();

    switch (action) {
      case "Go to collection":
        alert("Opening collection...");
        break;

      case "Shop":
        alert("Redirecting to shop...");
        break;

      case "Create":
        alert("Launching shoe customizer...");
        break;

      default:
        alert("Action triggered!");
    }
  });
});

// ===== NAVIGATION LINKS =====
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    alert(`Navigating to ${link.textContent} section`);
  });
});

// ===== TRENDING IMAGE HOVER EFFECT (JS-enhanced) =====
const trendItems = document.querySelectorAll(".trend-item, .trending-large");

trendItems.forEach(item => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "scale(1.02)";
    item.style.transition = "0.3s ease";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "scale(1)";
  });
});
