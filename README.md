# Book Manager — Step-by-Step Guide

---

## 1. Planning the Layout

Before writing any code, let's sketch what we want to build:

**Single book card:**

```
  ╭─────────────────────╮
  │                 ● ──┼── Add to fav
  │  ╭─────────────╮    │
  │  │             │    │
  │  │   image     │    │
  │  │             │    │
  │  ╰─────────────╯    │
  │                     │
  │  Book Name          │
  │  Author Name        │
  │  Price              │
  │                     │
  ╰─────────────────────╯
```

**Full page layout:**

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  ┌──────────────────────────────────────────────────────────┐    ║
║  │  Add Form                                                │    ║
║  └──────────────────────────────────────────────────────────┘    ║
║                                                                  ║
║  ┌──────────────────────────────────────────────────────────┐    ║
║  │  ╭──────╮  ╭──────╮  ╭──────╮  ╭──────╮  ╭──────╮        │    ║  ← Book Cards
║  │  │      │  │      │  │      │  │      │  │      │        │    ║
║  │  │      │  │      │  │      │  │      │  │      │        │    ║
║  │  ╰──────╯  ╰──────╯  ╰──────╯  ╰──────╯  ╰──────╯        │    ║
║  └──────────────────────────────────────────────────────────┘    ║
║                                                                  ║
║  ┌──────────┬──────────┬──────────┬──────────┐                   ║  ← Book Table
║  │          │          │          │          │                   ║
║  ├──────────┼──────────┼──────────┼──────────┤                   ║
║  │          │          │          │          │                   ║
║  └──────────┴──────────┴──────────┴──────────┘                   ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

---

## 2. Setting Up the HTML Structure

Based on our sketch, we create the basic HTML — a form for adding books and empty containers for displaying them:

```html
<form id="bookForm" onsubmit="addBook(event)">
    <input type="text" id="title" placeholder="Title...">
    <input type="text" id="author" placeholder="Author...">
    <input type="number" id="price" placeholder="Price...">
    <select id="genre">
        <option value="" selected disabled>All genres</option>
        <option value="Fiction">Fiction</option>
        <option value="Non-Fiction">Non-Fiction</option>
        <option value="Science Fiction">Science Fiction</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Mystery">Mystery</option>
    </select>
    <input type="text" id="imgUrl" placeholder="ImageUrl...">
    <button>Add book</button>
</form>

<div id="booksContainer"></div>
<div id="booksTable"></div>
<div id="booksInfo"></div>
```

---

## 3. Reading Input Values

First, let's grab references to the input elements and verify we can read their values:

```js
const bookTitle = document.getElementById('title');
const bookAuthor = document.getElementById('author');
const bookPrice = document.getElementById('price');
const bookGenre = document.getElementById('genre');

const addBook = (event) => {
    event.preventDefault();

    console.log(bookTitle.value, bookAuthor.value, bookPrice.value, bookGenre.value);
}
```

> **Why `event.preventDefault()`?** — By default, submitting a form reloads the page. We prevent that so JavaScript can handle everything.

---

## 4. Creating a Book Object

Now instead of just logging raw values, let's group them into an object:

```js
const addBook = (event) => {
    event.preventDefault();

    const book = {
        title: bookTitle.value,
        author: bookAuthor.value,
        price: bookPrice.value,
        genre: bookGenre.value
    }

    console.log(book);
}
```

---

## 5. Storing Books in an Array

We need an array to hold all books. We also add the image URL input and use `+` to convert price from string to number:

```js
const books = [];

const bookTitle = document.getElementById('title');
const bookAuthor = document.getElementById('author');
const bookPrice = document.getElementById('price');
const bookGenre = document.getElementById('genre');
const bookImgUrl = document.getElementById('imgUrl');

const addBook = (event) => {
    event.preventDefault();

    const book = {
        title: bookTitle.value,
        author: bookAuthor.value,
        price: +bookPrice.value,   // "+" converts string to number
        genre: bookGenre.value,
        imgUrl: bookImgUrl.value
    }

    books.push(book);
    console.log(books);
}
```

---

## 6. Resetting the Form

After adding a book, the form should clear itself so the user can add another one right away:

```js
const addBook = (event) => {
    event.preventDefault();

    const book = {
        title: bookTitle.value,
        author: bookAuthor.value,
        price: +bookPrice.value,
        genre: bookGenre.value,
        imgUrl: bookImgUrl.value
    }

    books.push(book);
    document.getElementById('bookForm').reset();

    console.log(books);
}
```

---

## 7. Rendering Book Cards

We want to display books as cards. First, let's create a static HTML template to design the card structure:

**HTML (temporary, just to see how it looks):**

```html
<div id="booksContainer">
    <div class="book">
        <div class="imgContainer">
            <img src="https://edit.org/images/cat/book-covers-big-2019101610.jpg" alt="book">
        </div>
        <div class="bookInfo">
            <h3>Title</h3>
            <p>Author</p>
            <p>Genre</p>
            <p>Price $</p>
        </div>
    </div>
</div>
```

Now let's write a function that generates this HTML dynamically from the `books` array:

**JS:**

```js
const printBooks = (books) => {
    let html = '';

    books.forEach(book => {
        html += `
        <div class="book">
            <div class="imgContainer">
                <img src="${book.imgUrl}" alt="${book.title}">
            </div>
            <div class="bookInfo">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <p>${book.price} $</p>
                <p>${book.genre}</p>
            </div>
        </div>
        `;
    });

    document.getElementById('booksContainer').innerHTML = html;
}
```

> **Note:** `printBooks` takes `books` as a parameter — this will be useful later for filtering.

---

## 8. Rendering a Table View

We can also display books in a table format:

```js
const printTable = () => {
    let html = `
    <table>
        <thead>
            <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Genre</th>
                <th>Price</th>
            </tr>
        </thead>
        <tbody>
    `;

    books.forEach(book => {
        html += `
            <tr>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td>${book.price} $</td>
            </tr>
        `;
    });

    html += `
        </tbody>
    </table>
    `;

    document.getElementById('booksTable').innerHTML = html;
}
```

---

## 9. Form Validation

Before adding a book, we should check that all fields are filled in properly:

```js
const validation = () => {
    if (bookTitle.value === '') {
        alert('Please enter a title');
        bookTitle.focus();
        return false;
    }
    if (bookAuthor.value === '') {
        alert('Please enter an author');
        bookAuthor.focus();
        return false;
    }
    if (bookPrice.value === '' || isNaN(bookPrice.value) || bookPrice.value <= 0) {
        alert('Please enter a price');
        bookPrice.focus();
        return false;
    }
    if (bookGenre.value === '') {
        alert('Please enter a genre');
        bookGenre.focus();
        return false;
    }
    if (bookImgUrl.value === '') {
        alert('Please enter an image url');
        bookImgUrl.focus();
        return false;
    }
    return true;
}


```

Call it at the beginning of `addBook()`, right after `preventDefault()`:

```js
event.preventDefault();
if (!validation()) return;
```

> If validation fails, `return` stops the function — the book won't be added.

---

## 10. localStorage — Saving Data Between Page Reloads

### Step 1: Load saved books on startup

Change the initial `books` declaration so it reads from localStorage first. If nothing is saved yet, it falls back to an empty array:

```diff
- const books = [];
+ const books = JSON.parse(localStorage.getItem('booksStorage')) || [];
```

### Step 2: Create a save function

```js
const saveToLocalStorage = () => {
    localStorage.setItem('booksStorage', JSON.stringify(books));
}
```

### Step 3: Save after adding a book

```js
const addBook = (event) => {
    event.preventDefault();
    if (!validation()) return;

    const book = {
        title: bookTitle.value,
        author: bookAuthor.value,
        price: +bookPrice.value,
        genre: bookGenre.value,
        imgUrl: bookImgUrl.value
    }

    books.push(book);
    saveToLocalStorage();

    document.getElementById('bookForm').reset();
    printBooks(books);
}
```

> **Don't forget** to call `printBooks(books)` on page load so saved books are displayed immediately!

---

## 11. Statistics — Average Price & Genre Count

Let's add some calculations:

```js
const calculateAvgPrice = () => {
    if (books.length === 0) return 0;
    const totalPrice = books.reduce((sum, book) => sum + book.price, 0)
    return totalPrice / books.length;
}

const countByGenre = () => {
    const genreCount = {};
    books.forEach(book => {
        genreCount[book.genre] = genreCount[book.genre] ? genreCount[book.genre] + 1 : 1;
    })
    return genreCount
}
```

Now render this info:

```js
const printBooksInfo = () => {
    const avgPrice = calculateAvgPrice();
    const genreCount = countByGenre();

    let html = `
        <p>Avg Price: ${avgPrice}</p>
        <p>Count by Genre: </p>
        <ul>
    `
    for (const genre in genreCount) {
        html += `<li>${genre}: ${genreCount[genre]}</li>`
    }
    html += `</ul>`

    document.getElementById('booksInfo').innerHTML = html;
}
```

### Global render calls (on page load):

```js
printBooks(books);
printTable();
printBooksInfo();
```

---

## 12. Filter Bar

### HTML — Add above `booksContainer`:

```html
<div id="filterBar">
    <input type="text" id="filterSearch" placeholder="Search...">
    <button id="sortAZ">Sort A-Z</button>
    <select id="filterGenre">
        <option value="" selected disabled>All genres</option>
        <option value="Fiction">Fiction</option>
        <option value="Non-Fiction">Non-Fiction</option>
        <option value="Science Fiction">Science Fiction</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Mystery">Mystery</option>
    </select>
</div>
```

### Search function

Filters books by title, author, or genre:

```js
const filterSearch = () => {
    const searchValue = document.getElementById('filterSearch').value.toLowerCase();
    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchValue) ||
        book.author.toLowerCase().includes(searchValue) ||
        book.genre.toLowerCase().includes(searchValue)
    );
    printBooks(filteredBooks);
}
```

### Sort function

```js
const sortByTitle = () => {
    const sortedBooks = books.sort((a, b) => a.title.localeCompare(b.title));
    printBooks(sortedBooks);
}
```

### Genre filter function

```js

const filterByGenre = () => {
    const genreValue = document.getElementById('filterGenre').value;
    const filteredBooks = books.filter(book => book.genre === genreValue);
    printBooks(filteredBooks);
}
```

### Attach event listeners

```js
if (document.getElementById('filterSearch')) {
    document.getElementById('filterSearch').addEventListener('input', filterSearch);
    document.getElementById('sortAZ').addEventListener('click', sortByTitle);
    document.getElementById('filterGenre').addEventListener('change', filterByGenre);
}
```

> `addEventListener('input', fn)` is the JS equivalent of `oninput="fn()"` in HTML. Using `addEventListener` is the preferred approach — it keeps JavaScript separate from HTML.

---

### Combined Filter (Optional Improvement)

The functions above work independently — searching resets the sort, sorting resets the search. If we want all filters to work **together**, we can combine them into one function:

```js
const filter = () => {
    let result = [...books];

    // Search
    const searchValue = document.getElementById('filterSearch').value.toLowerCase();
    if (searchValue) {
        result = result.filter(book =>
            book.title.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue) ||
            book.genre.toLowerCase().includes(searchValue)
        );
    }

    // Genre
    const selectedGenre = document.getElementById('filterGenre').value;
    if (selectedGenre) {
        result = result.filter(book => book.genre === selectedGenre);
    }

    // Sort (use a checkbox instead of a button for this approach)
    if (document.getElementById('sortAZ').checked) {
        result.sort((a, b) => a.title.localeCompare(b.title));
    }

    printBooks(result);
}
```

> Since `printBooks` already takes an array as a parameter, we can pass either the full `books` array or any filtered subset — the same function handles both cases.

---

## 13. Delete & Update

### Add buttons to each card

Using `forEach`'s second argument (`index`), we pass each book's position to the delete/update functions:

```js
const printBooks = (books) => {
    let html = '';

    books.forEach((book, index) => {
        html += `
        <div class="book">
            <div class="imgContainer">
                <img src="${book.imgUrl}" alt="${book.title}">
            </div>
            <div class="bookInfo">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <p>${book.genre}</p>
                <p>${book.price} $</p>
            </div>
            <div class="bookBtns">
                <button onclick="deleteBook(${index})">Delete</button>
                <button onclick="updateBook(${index})">Update</button>
            </div>
        </div>
        `;
    });

    document.getElementById('booksContainer').innerHTML = html;
}
```

### First, verify the index is correct

```js
const deleteBook = (index) => {
    console.log(index);
}

const updateBook = (index) => {
    console.log(index);
}
```

> Always test step-by-step! Make sure the index comes through before writing the actual logic.

### Now implement the functions

**Delete** — removes the book and refreshes all views:

```js
const deleteBook = (index) => {
    books.splice(index, 1);
    saveToLocalStorage();

    printBooks(books);
    printTable();
    printBooksInfo();
}
```

**Update** — fills the form with the book's data so the user can edit it, then removes the old entry:

```js
const updateBook = (index) => {
    // Populate the form with the book's current data
    const book = books[index];
    bookTitle.value = book.title;
    bookAuthor.value = book.author;
    bookPrice.value = book.price;
    bookGenre.value = book.genre;
    bookImgUrl.value = book.imgUrl;

    // Remove the old book from the array
    books.splice(index, 1);
    saveToLocalStorage();

    printBooks(books);
    printTable();
    printBooksInfo();
}
```

> The user edits the form and clicks "Add book" again — this effectively replaces the old book with the updated version.


## 14. Multi-Page Navigation & Dynamic Menu

We want to have multiple pages (Home, About, Chart) with a shared navigation menu. Add this to every HTML page (`index.html`, `about.html`, `chart.html`):

```html
<nav id="menu"></nav>
```

Now create a function that generates the menu dynamically:

```js
const drawMenu = () => {
    const menuContainer = document.getElementById('menu');
    if (menuContainer) {
        menuContainer.innerHTML = `
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="chart.html">Chart</a>
        `;
    }
}
```

Don't forget to call it!

```js
drawMenu();
```

### The Problem: Page-Specific Code

Right now we call `printBooks()`, `printTable()`, and `printBooksInfo()` globally — but these functions look for elements that only exist on `index.html`. On other pages (about, chart), they will crash because the elements aren't there.

**Solution:** wrap all index-page rendering into one function and check if the page has the required elements:

```js
const printAll = () => {
    if (document.getElementById('bookForm')) {
        printBooks(books);
        printTable();
        printBooksInfo();
    }
}
```

Now call `printAll()` instead of the three separate functions. Also replace the three print calls inside `deleteBook()` and `updateBook()` with a single `printAll()`.

---

## 15. Chart Page (Chart.js)

### Step 1: Add the Chart.js library to `chart.html`

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

### Step 2: Set up the HTML body

```html
<body>
    <h1>Chart</h1>
    <nav id="menu"></nav>
    <canvas id="myChart"></canvas>
</body>
```

### Step 3: Create the chart in JS

We reuse our `countByGenre()` function to get the data, then pass it to Chart.js:

```js
if (document.getElementById('myChart')) {
    const ctx = document.getElementById('myChart');
    const genreCount = countByGenre();

    const labels = [];
    const data = [];

    for (const genre in genreCount) {
        labels.push(genre);
        data.push(genreCount[genre]);
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Books by Genre',
                data: data,
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}
```

> We wrap everything in `if (document.getElementById('myChart'))` so this code only runs on the chart page.

---

## 16. Add to Favorites

### Step 1: Add a button inside each book card (in `printBooks`)

```html
<div class="addToFav">
    <button onclick="addToFav(${index})">Add to Fav</button>
</div>
```

### Step 2: Create a favorites array (loaded from localStorage)

```js
const favBooks = JSON.parse(localStorage.getItem('favBooks')) || [];
```

### Step 3: Write the add-to-favorites function

```js
const addToFav = (index) => {
    if (favBooks.find(book => book.title === books[index].title && book.author === books[index].author)) {
        alert('Book already in favorites');
        return;
    }
    favBooks.push(books[index]);
    localStorage.setItem('favBooks', JSON.stringify(favBooks));
    alert('Book added to favorites');
}

```

### Step 4: Render favorites on the About page

```js
const printFavBooks = () => {
    const favBooksContainer = document.getElementById('favBooks');
    if (!favBooksContainer) return;

    let html = '';
    favBooks.forEach(book => {
        html += `
        <div class="book">
            <div class="imgContainer">
                <img src="${book.imgUrl}" alt="${book.title}">
            </div>
            <div class="bookInfo">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <p>${book.price} $</p>
                <p>${book.genre}</p>
            </div>
        </div>
        `;
    });
    favBooksContainer.innerHTML = html;
}
```

> Don't forget to call `printFavBooks()` on page load!

### Step 5: Sync delete — remove from favorites when deleting from the main list

When a book is deleted from the main page, we also want to remove it from favorites (if it's there):

```js

const deleteBook = (index) => {
    // Check if this book is in favorites and remove it
    const favIndex = favBooks.findIndex(book => book.title === books[index].title && book.author === books[index].author);
    if (favIndex !== -1) {
        favBooks.splice(favIndex, 1);
        localStorage.setItem('favBooks', JSON.stringify(favBooks));
        printFavBooks();
    }

    // Remove from main list
    books.splice(index, 1);
    saveToLocalstorage();

    printAll();
}
```

---

## 17. AJAX — Fetching Data from an API

Let's say we want to show a list of clients on the About page. We'll fetch them from an external API.

### HTML (in `about.html`):

```html
<div>Our happy clients</div>
<div id="clients"></div>
```

### Fetch function (async/await):

```js
const getClients = async () => {
    const response = await fetch('https://dummyjson.com/users');
    const { users } = await response.json();
    displayClients(users);
}
```

> `async/await` makes asynchronous code look synchronous. `fetch()` sends an HTTP request, and we `await` its response. We then destructure `{ users }` from the JSON data.

### Display function:

```js
const displayClients = (users) => {
    const clientsContainer = document.getElementById('clients');
    if (!clientsContainer) return;

    let html = '';
    users.forEach(user => {
        html += `
        <div class="client">
            <img src="${user.image}" alt="${user.firstName}">
            <h3>${user.firstName} ${user.lastName}</h3>
            <p>${user.email}</p>
            <p>${user.phone}</p>
        </div>
        `;
    });
    clientsContainer.innerHTML = html;
}
```

Don't forget to call it on page load:

```js
getClients();
```