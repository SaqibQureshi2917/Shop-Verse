const cart = JSON.parse(localStorage.getItem("cart")) || []

// Update cart count in navigation across all pages
function updateCartCount() {
  const cartCountElements = document.querySelectorAll(".cart-count")
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  console.log("[v0] Updating cart count to:", totalItems)
  cartCountElements.forEach((element) => {
    element.textContent = totalItems
  })
}

// Add to cart function with button state management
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

// Initialize cart count when page loads
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Page loaded, initializing cart count")
  updateCartCount()
})
