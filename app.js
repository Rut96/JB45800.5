

const books = JSON.parse(localStorage.getItem('booksStorage')) || [];
const favBooks = JSON.parse(localStorage.getItem('favBooks')) || [];


const bookTitle = document.getElementById('title')
const bookAuthor = document.getElementById('author')
const bookPrice = document.getElementById('price')
const bookGenre = document.getElementById('genre')
const bookImgUrl = document.getElementById('imgUrl')


const addBook = (event) => {

    event.preventDefault();
    if (!validation()) return;

    const book = {
        title: bookTitle.value,
        author: bookAuthor.value,
        price: +bookPrice.value,
        genre: bookGenre.value,
        imgUrl: bookImgUrl.value,
    }

    books.push(book);

    saveToLocalStorage();

    document.getElementById('bookForm').reset();

    // printBooks(books); 
    // printTable();
    // printBooksInfo();
    printAll();
}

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
                <p>${book.price} $</p>
                <p>${book.genre}</p>
            </div>    
            <div class="bookBtns">
                <button onclick="deleteBook(${index})">Delete</button>
                <button onclick="updateBook(${index})">Update</button>
            </div>   
            <div class="addToFav">
                <button onclick="addToFav(${index})">Add to Fav</button>
            </div>    
        </div>
        `
    })
    document.getElementById('booksContainer').innerHTML = html;
}

const printTable = () => {
    let html = `
    <table>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Price</th>
                    <th>Genre</th>
                </tr>
            </thead>
            <tbody>
    `;
    books.forEach(book => {
        html +=
            `
        <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.price}</td>
            <td>${book.genre}</td>
        </tr>
        `
    })

    html += `
            </tbody>
        </table>
        `;

    document.getElementById('booksTable').innerHTML = html;
}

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

const saveToLocalStorage = () => {
    localStorage.setItem('booksStorage', JSON.stringify(books));
}

// ---- info ----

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

//  --- filter ----

const filterSearch = () => {
    const searchValue = document.getElementById('filterSearch').value.toLowerCase();
    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchValue) ||
        book.author.toLowerCase().includes(searchValue) ||
        book.genre.toLowerCase().includes(searchValue)
    );
    printBooks(filteredBooks);
}

const sortByTitle = () => {
    const sortedBooks = books.sort((a, b) => a.title.localeCompare(b.title));
    printBooks(sortedBooks);
}

const filterByGenre = () => {
    const genreValue = document.getElementById('filterGenre').value;
    const filteredBooks = books.filter(book => book.genre === genreValue);
    printBooks(filteredBooks);
}

if (document.getElementById('filterSearch')) {
    document.getElementById('filterSearch').addEventListener('input', filterSearch);
    document.getElementById('sortAZ').addEventListener('click', sortByTitle);
    document.getElementById('filterGenre').addEventListener('change', filterByGenre);
}


// ---- update / delete -----

const deleteBook = (index) => {

    const favIndex = favBooks.findIndex(book => book.title === books[index].title && book.author === books[index].author);
    if (favIndex !== -1) {
        favBooks.splice(favIndex, 1);
        localStorage.setItem('favBooks', JSON.stringify(favBooks));
        printFavBooks();
    }


    books.splice(index, 1);
    saveToLocalStorage();

    printAll();
}

const updateBook = (index) => {
    const book = books[index];
    bookTitle.value = book.title;
    bookAuthor.value = book.author
    bookPrice.value = book.price;
    bookGenre.value = book.genre;
    bookImgUrl.value = book.imgUrl;
    deleteBook(index);
}

// ---- chart ------

if (document.getElementById('myChart')) {
    const ctx = document.getElementById('myChart');

    const genreCount = countByGenre();

    const labels = []
    const data = []

    for (const genre in genreCount) {
        labels.push(genre)
        data.push(genreCount[genre])
    }


    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '# of Votes',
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

// ----- add to favorite ------

const addToFav = (index) => {
    if (favBooks.find(book => book.title === books[index].title && book.author === books[index].author)) {
        alert('Book already in favorites');
        return;
    }
    favBooks.push(books[index]);
    localStorage.setItem('favBooks', JSON.stringify(favBooks));
    alert('Book added to favorites');
}

const printFavBooks = () => {
    const favBooksContainer = document.getElementById('favBooks');
    if (favBooksContainer) {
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
            `
        })
        favBooksContainer.innerHTML = html;
    }
}

printFavBooks();


const getClients = async () => {
    const response = await fetch('https://dummyjson.com/users');
    const { users } = await response.json();
    displayClients(users);
}

const displayClients = (users) => {
    const clientsContainer = document.getElementById('clients');
    if (clientsContainer) {
        let html = '';
        users.forEach(user => {
            html += `
            <div class="client">
                <img src="${user.image}" alt="${user.firstName}">
                    <h3>${user.firstName} ${user.lastName}</h3>
                    <p>${user.email}</p>
                    <p>${user.phone}</p>
            </div>
            `
        })
        clientsContainer.innerHTML = html;
    }
}


if (document.getElementById('clients')) getClients();

// draw menu
const drawMenu = () => {
    const menuContainer = document.getElementById('menu');
    if (menuContainer) {
        menuContainer.innerHTML =
            `
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="chart.html">Chart</a>
        `
    }
}


const printAll = () => {
    if (document.getElementById('booksContainer')) {
        printBooks(books);
        printTable();
        printBooksInfo();
    }
}

printAll();
drawMenu();