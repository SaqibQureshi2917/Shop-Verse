// Handle contact form submission
function handleContactForm(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const contactData = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  }

  console.log("[v0] Contact form submitted:", contactData)

  // Show success message
  const successMessage = document.getElementById("contactSuccess")
  successMessage.classList.add("active")

  // Reset form
  e.target.reset()

  // Hide success message after 3 seconds
  setTimeout(() => {
    successMessage.classList.remove("active")
  }, 3000)
}

// Declare updateCartCount function
function updateCartCount() {
  console.log("Cart count updated")
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount()

  // Contact form submission
  const form = document.getElementById("contactForm")
  form.addEventListener("submit", handleContactForm)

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
