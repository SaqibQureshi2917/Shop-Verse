let allProducts = []
let filteredProducts = []

// ✅ Fetch all products (Fixed API + error handling)
async function loadProducts() {
  const container = document.getElementById("productsGrid")

  try {
    console.log("[v1] Fetching products from API...")
    const response = await fetch("https://dummyjson.com/products?limit=50")
    const data = await response.json()
    allProducts = data.products
    console.log("[v1] Products fetched successfully:", allProducts.length)
    filteredProducts = [...allProducts]
    displayProducts(filteredProducts)
  } catch (error) {
    console.error("[v1] Error loading products:", error)
    container.innerHTML =
      "<p style='color:red; text-align:center; margin-top:2rem;'>Error loading products. Please try again later.</p>"
  }
}

// ✅ Display products (unchanged, just adapted to new API field names)
function displayProducts(products) {
  const container = document.getElementById("productsGrid")
  const countElement = document.getElementById("productsCount")

  countElement.textContent = `Showing ${products.length} products`

  if (products.length === 0) {
    container.innerHTML =
      '<p style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">No products found matching your criteria.</p>'
    return
  }

  container.innerHTML = products
    .map(
      (product) => `
        <div class="product-card" onclick="showProductModal(${product.id})">
            <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <span class="stars">${"★".repeat(Math.round(product.rating))}${"☆".repeat(5 - Math.round(product.rating))}</span>
                    <span class="rating-count">(${product.stock} in stock)</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")}, event.target)">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// ✅ Filter products (same as original)
function filterProducts() {
  const category = document.getElementById("categoryFilter").value
  const maxPrice = Number.parseFloat(document.getElementById("priceRange").value)

  filteredProducts = allProducts.filter((product) => {
    const matchesCategory = category === "all" || product.category === category
    const matchesPrice = product.price <= maxPrice
    return matchesCategory && matchesPrice
  })

  sortProducts()
}

// ✅ Sort products (same as original)
function sortProducts() {
  const sortBy = document.getElementById("sortFilter").value

  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price)
      break
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price)
      break
    case "name":
      filteredProducts.sort((a, b) => a.title.localeCompare(b.title))
      break
    default:
      filteredProducts = [...allProducts].filter((product) => {
        const category = document.getElementById("categoryFilter").value
        const maxPrice = Number.parseFloat(document.getElementById("priceRange").value)
        const matchesCategory = category === "all" || product.category === category
        const matchesPrice = product.price <= maxPrice
        return matchesCategory && matchesPrice
      })
  }

  displayProducts(filteredProducts)
}

// ✅ Show product modal (adjusted to new API)
function showProductModal(productId) {
  const product = allProducts.find((p) => p.id === productId)
  if (!product) return

  const modal = document.getElementById("productModal")
  const modalBody = document.getElementById("modalBody")

  modalBody.innerHTML = `
        <div class="modal-product">
            <img src="${product.thumbnail}" alt="${product.title}" class="modal-product-image">
            <div class="modal-product-details">
                <p class="product-category">${product.category}</p>
                <h2>${product.title}</h2>
                <div class="product-rating">
                    <span class="stars">${"★".repeat(Math.round(product.rating))}${"☆".repeat(5 - Math.round(product.rating))}</span>
                    <span class="rating-count">(Stock: ${product.stock})</span>
                </div>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p>${product.description}</p>
                <button class="btn btn-primary btn-full" onclick="addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")}, this); closeModal()">
                    Add to Cart
                </button>
            </div>
        </div>
    `

  modal.classList.add("active")
}

// ✅ Close modal
function closeModal() {
  const modal = document.getElementById("productModal")
  modal.classList.remove("active")
}

// ✅ Initialize (unchanged)
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v1] Products page loaded")
  loadProducts()
  updateCartCount()

  // Price range slider
  const priceRange = document.getElementById("priceRange")
  const maxPrice = document.getElementById("maxPrice")

  priceRange.addEventListener("input", (e) => {
    maxPrice.textContent = `$${e.target.value}`
    filterProducts()
  })

  // Category filter
  document.getElementById("categoryFilter").addEventListener("change", filterProducts)

  // Sort filter
  document.getElementById("sortFilter").addEventListener("change", sortProducts)

  // Reset filters
  document.getElementById("resetFilters").addEventListener("click", () => {
    document.getElementById("categoryFilter").value = "all"
    document.getElementById("priceRange").value = "1000"
    document.getElementById("maxPrice").textContent = "$1000"
    document.getElementById("sortFilter").value = "default"
    filterProducts()
  })

  // Modal close
  document.getElementById("modalClose").addEventListener("click", closeModal)

  // Close modal on outside click
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target.id === "productModal") {
      closeModal()
    }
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

// ✅ Fixed Cart Count Function (working now)
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || []
  const count = cart.reduce((total, item) => total + (item.quantity || 1), 0)
  const cartCountElement = document.getElementById("cart-count")
  if (cartCountElement) cartCountElement.textContent = count
  console.log("[v1] Cart count updated:", count)
}
