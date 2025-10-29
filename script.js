// Cart functionality
const cart = JSON.parse(localStorage.getItem("cart")) || []

// Update cart count in navigation
function updateCartCount() {
  const cartCount = document.querySelectorAll(".cart-count")
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  cartCount.forEach((element) => {
    element.textContent = totalItems
  })
}

function addToCart(product, buttonElement = null) {
  const existingItem = cart.find((item) => item.id === product.id)

  if (buttonElement) {
    buttonElement.disabled = true
    const originalText = buttonElement.textContent
    buttonElement.textContent = "Adding..."

    setTimeout(() => {
      buttonElement.disabled = false
      buttonElement.textContent = originalText
    }, 1000)
  }

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      ...product,
      quantity: 1,
    })
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartCount()
  showNotification("Product added to cart!")
}

// Show notification
function showNotification(message) {
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideInRight 0.3s ease-out reverse"
    setTimeout(() => notification.remove(), 300)
  }, 2000)
}

// Fetch and display featured products on home page
async function loadFeaturedProducts() {
  const container = document.getElementById("featuredProducts")
  if (!container) return

  try {
    console.log("[v0] Fetching featured products...")
    const response = await fetch("https://fakestoreapi.com/products?limit=4")
    const products = await response.json()
    console.log("[v0] Products fetched:", products.length)

    container.innerHTML = products
      .map(
        (product) => `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-rating">
                        <span class="stars">${"★".repeat(Math.round(product.rating.rate))}${"☆".repeat(5 - Math.round(product.rating.rate))}</span>
                        <span class="rating-count">(${product.rating.count})</span>
                    </div>
                    <div class="product-footer">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <button class="add-to-cart-btn" onclick="handleAddToCart(event, ${JSON.stringify(product).replace(/"/g, "&quot;")})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `,
      )
      .join("")
  } catch (error) {
    console.error("[v0] Error loading featured products:", error)
    container.innerHTML = "<p>Error loading products. Please try again later.</p>"
  }
}

function handleAddToCart(event, product) {
  const button = event.target
  addToCart(product, button)
}

// Mobile menu toggle
function setupMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const navLinks = document.querySelector(".nav-links")

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex"
      if (navLinks.style.display === "flex") {
        navLinks.style.position = "absolute"
        navLinks.style.top = "100%"
        navLinks.style.left = "0"
        navLinks.style.right = "0"
        navLinks.style.backgroundColor = "var(--color-background)"
        navLinks.style.flexDirection = "column"
        navLinks.style.padding = "1rem"
        navLinks.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.1)"
      }
    })
  }
}

// Newsletter form
function setupNewsletter() {
  const newsletterForms = document.querySelectorAll(".newsletter-form")
  newsletterForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      showNotification("Thank you for subscribing!")
      form.reset()
    })
  })
}

// Initialize everything when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Initializing page...")
  setupMobileMenu()
  setupNewsletter()
  loadFeaturedProducts()
})
