// Select elements
const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");
const addBtn = document.getElementById("addBtn");
const bookContainer = document.getElementById("bookContainer");

// Add event listener to button
addBtn.addEventListener("click", addBook);

// Function to add a new book
function addBook() {

    // Get input values
    const title = titleInput.value;
    const author = authorInput.value;

    // Validate inputs
    if (title === "" || author === "") {
        alert("Please enter both title and author");
        return;
    }

    // Create book card
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    // Add book information
    bookCard.innerHTML = `
        <p>Title: ${title} | Author: ${author}</p>
    `;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Delete book when button clicked
    deleteBtn.addEventListener("click", function () {
        deleteBook(bookCard);
    });

    // Add delete button to card
    bookCard.appendChild(deleteBtn);

    // Add card to container
    bookContainer.appendChild(bookCard);

    // Clear inputs
    titleInput.value = "";
    authorInput.value = "";
}

// Function to delete a book
function deleteBook(bookElement) {
    bookElement.remove();
}