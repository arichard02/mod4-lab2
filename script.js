// // DOM elements
// let itemInput = document.getElementById("itemInput");
// let addItemButton = document.getElementById("addItemButton");
// let removeItemButton = document.getElementById("removeItemButton");
// let searchInput = document.getElementById("searchInput");
// let searchButton = document.getElementById("searchButton");
// let cartList = document.getElementById("cart");

// // Add item
// addItemButton.addEventListener("click", function () {
//   let item = itemInput.value.trim();

//   if (item === "") return;

//   addItem(item);     
//   renderList(shoppingList);
//   displayList();
//   itemInput.value = "";
// });

// // Remove last item
// removeItemButton.addEventListener("click", function () {
//   removeLastItem();  // YOUR function
//   renderList(shoppingList);
//   displayList();
// });

// // Search items
// searchButton.addEventListener("click", function () {
//   let results = filterItems(searchInput.value);
//   renderList(results);
// });

// // Render function
// function renderList(list) {
//   cartList.innerHTML = "";

//   list.forEach(item => {
//     let li = document.createElement("li");
//     li.textContent = item;
//     cartList.appendChild(li);
//   });
// }



//  DOM elements
const itemInput = document.getElementById("itemInput");
const addItemButton = document.getElementById("addItemButton");
const removeItemButton = document.getElementById("removeItemButton");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const cartList = document.getElementById("cart");

// show list in the browser
const renderList = (list) => {
  cartList.innerHTML = ""; // Clear existing list

  list.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    cartList.appendChild(li);
  });
};

// event listener for button to add  item 
const renderList = (list) => {
  cartList.innerHTML = ""; // Clear existing list

  list.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    cartList.appendChild(li);
  });
};


  addItem(item);              // Add item to array
  renderList(shoppingList);   // Update UI
  displayList();              // Log to console
  itemInput.value = "";       // Clear input field
});


// event listener for remove item button 
removeItemButton.addEventListener("click", () => {
  removeLastItem();           // Remove last item from array
  renderList(shoppingList);   // Update UI
  displayList();              // Log to console
});

// event listener for search button 
searchButton.addEventListener("click", () => {
  const results = filterItems(searchInput.value);
  renderList(results);        // Display filtered results
});