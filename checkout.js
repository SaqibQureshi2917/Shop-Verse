// Load checkout items
function loadCheckoutItems() {
  const container = document.getElementById("checkoutItems")
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  if (cart.length === 0) {
    window.location.href = "cart.html"
    return
  }

  container.innerHTML = cart
    .map(
      (item) => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.title}" class="checkout-item-image">
            <div class="checkout-item-details">
                <h4>${item.title}</h4>
                <p>Qty: ${item.quantity} × $${item.price.toFixed(2)}</p>
            </div>
        </div>
    `,
    )
    .join("")

  updateCheckoutSummary()
}

// Update checkout summary
function updateCheckoutSummary() {
  const cart = JSON.parse(localStorage.getItem("cart")) || []
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 10
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`
  document.getElementById("shipping").textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`
  document.getElementById("tax").textContent = `$${tax.toFixed(2)}`
  document.getElementById("total").textContent = `$${total.toFixed(2)}`
}

async function handleCheckout(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  const orderData = {
    customer: {
      name: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    },
    address: {
      street: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      zipCode: formData.get("zipCode"),
      country: formData.get("country"),
    },
    paymentMethod: formData.get("paymentMethod"),
    items: cart,
    total: document.getElementById("total").textContent,
    orderDate: new Date().toLocaleDateString(),
  }

  console.log("[v0] Order placed:", orderData)

  try {
    await sendOrderEmail(orderData)
  } catch (error) {
    console.error("[v0] Error sending email:", error)
  }

  localStorage.removeItem("cart")
  updateCartCount()

  // Show success modal
  const modal = document.getElementById("successModal")
  modal.classList.add("active")
}

async function sendOrderEmail(orderData) {
  const itemsList = orderData.items
    .map((item) => `- ${item.title} (Qty: ${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`)
    .join("\n")

  const emailContent = `
Order Confirmation - ShopHub

Dear ${orderData.customer.name},

Thank you for your order! Here are your order details:

ORDER INFORMATION:
Order Date: ${orderData.orderDate}
Order Total: ${orderData.total}

ITEMS ORDERED:
${itemsList}

SHIPPING ADDRESS:
${orderData.address.street}
${orderData.address.city}, ${orderData.address.state} ${orderData.address.zipCode}
${orderData.address.country}

PAYMENT METHOD:
${orderData.paymentMethod}

CONTACT INFORMATION:
Name: ${orderData.customer.name}
Email: ${orderData.customer.email}
Phone: ${orderData.customer.phone}

Your order will be shipped soon. You will receive a tracking number via email.

Thank you for shopping with ShopHub!

Best regards,
ShopHub Team
  `

  // Using a simple email service (you can replace with EmailJS or your backend)
  try {
    const response = await fetch("https://formspree.io/f/xyzabc", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: orderData.customer.email,
        message: emailContent,
        name: orderData.customer.name,
      }),
    })

    if (response.ok) {
      console.log("[v0] Email sent successfully")
      showNotification("Order confirmation sent to your email!")
    }
  } catch (error) {
    console.error("[v0] Email service error:", error)
    // Email service is optional, order still completes
    showNotification("Order placed! (Email service unavailable)")
  }
}

// Update cart count
function updateCartCount() {
  const cartCountElements = document.querySelectorAll(".cart-count")
  const cart = JSON.parse(localStorage.getItem("cart")) || []
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  cartCountElements.forEach((element) => {
    element.textContent = totalItems
  })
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

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadCheckoutItems()
  updateCartCount()

  // Form submission
  const form = document.getElementById("checkoutForm")
  form.addEventListener("submit", handleCheckout)

  // Success button
  document.getElementById("successBtn").addEventListener("click", () => {
    window.location.href = "index.html"
  })

  // Mobile menu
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
})
