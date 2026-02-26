const products = [
    // Electronics
    { name: "Laptop", price: 50000, category: "electronics" },
    { name: "Smartphone", price: 25000, category: "electronics" },
    { name: "Headphones", price: 2000, category: "electronics" },
    { name: "Bluetooth Speaker", price: 3500, category: "electronics" },
    { name: "Smart Watch", price: 7000, category: "electronics" },
    { name: "Tablet", price: 18000, category: "electronics" },
    { name: "Gaming Mouse", price: 1200, category: "electronics" },
    { name: "Keyboard", price: 1500, category: "electronics" },
    { name: "Power Bank", price: 1000, category: "electronics" },
    { name: "Monitor", price: 12000, category: "electronics" },

    // Clothing
    { name: "T-Shirt", price: 800, category: "clothing" },
    { name: "Jeans", price: 1500, category: "clothing" },
    { name: "Jacket", price: 3000, category: "clothing" },
    { name: "Sneakers", price: 4000, category: "clothing" },
    { name: "Cap", price: 600, category: "clothing" },
    { name: "Hoodie", price: 2200, category: "clothing" },
    { name: "Shirt", price: 1300, category: "clothing" },
    { name: "Shorts", price: 900, category: "clothing" },
    { name: "Formal Pants", price: 2000, category: "clothing" },
    { name: "Sweater", price: 2500, category: "clothing" }
];

const container = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");
const searchInput = document.getElementById("searchInput");

function displayProducts() {
    let filtered = [...products];

    // Category filter
    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    // Search
    const searchValue = searchInput.value.toLowerCase();
    filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchValue)
    );

    // Sorting
    if (sortPrice.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortPrice.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    container.innerHTML = "";

    filtered.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <h4>${product.name}</h4>
                <div class="price">₹${product.price}</div>
                <div class="category">${product.category}</div>
                <button>Add to Cart</button>
            </div>
        `;
    });
}

categoryFilter.addEventListener("change", displayProducts);
sortPrice.addEventListener("change", displayProducts);
searchInput.addEventListener("input", displayProducts);

displayProducts();