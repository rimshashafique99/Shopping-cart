let products = [];

const form = document.getElementById('item-form');
const itemInput = document.getElementById('item-name');
const categoryList = document.getElementById('category');
const button = document.getElementById('submit');
const cartItems = document.getElementById('cart-items-list');
const removeButton = document.getElementsByClassName('remove-category');
const totalItems = document.getElementById('total-items');
const renderCart = () =>{
    // 1️⃣ Clear all existing items first
  document.querySelectorAll(".cart-items").forEach((div) => {
    div.innerHTML = "";
  });

  // 2️⃣ Loop over products array
    
    for (let product of products) {
    // 3️⃣ Find correct category container
    const categoryContainer = document.querySelector(
      `.category[data-category="${product.category}"] .cart-items`
    );

    // 4️⃣ Create item element
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.textContent = product.name;

    // 5️⃣ Append to category
    categoryContainer.appendChild(itemDiv);
  }
  totalItems.textContent = products.length;

}
document.querySelectorAll(".remove-category").forEach((removeButton) => {
  removeButton.addEventListener("click", () => {
    const category = removeButton.closest(".category").dataset.category;

    products = products.filter(
      (product) => product.category !== category
    );

    renderCart();
  });
});

            
form.addEventListener('submit', (e) =>{
    e.preventDefault();
    const itemName = itemInput.value.trim();
    const category = categoryList.value;
    if(!itemName || !category) return;
        {
          
            products.push({name: itemName, category: category});
            
             renderCart();
             itemInput.value = '';
            categoryList.value = '';
        }
    
})