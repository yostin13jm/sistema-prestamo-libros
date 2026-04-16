// CARGAR DATOS
let books = JSON.parse(localStorage.getItem("books")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let loans = JSON.parse(localStorage.getItem("loans")) || [];

// GUARDAR
function saveData() {
    localStorage.setItem("books", JSON.stringify(books));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loans", JSON.stringify(loans));
}

// ================= LIBROS =================

function addBook() {
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;

    if (!title || !author) {
        alert("Completa todos los campos");
        return;
    }

    if (title.length < 2) {
        alert("Título muy corto");
        return;
    }

    books.push({ title, author, available: true });

    saveData();
    renderBooks();
    updateSelects();

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";

    alert("Libro registrado correctamente");
}

function renderBooks() {
    let list = document.getElementById("bookList");
    list.innerHTML = "";

    books.forEach((book, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <strong>${book.title}</strong> - ${book.author} 
            (${book.available ? "Disponible" : "Prestado"})
            
            <button onclick="editBook(${index})">Editar</button>
            <button onclick="deleteBook(${index})">Eliminar</button>
        `;

        list.appendChild(li);
    });
}

function editBook(index) {
    let newTitle = prompt("Nuevo título:", books[index].title);
    let newAuthor = prompt("Nuevo autor:", books[index].author);

    if (newTitle && newAuthor) {
        books[index].title = newTitle;
        books[index].author = newAuthor;

        saveData();
        renderBooks();
        updateSelects();
    }
}

function deleteBook(index) {
    if (!books[index].available) {
        alert("No puedes eliminar un libro prestado");
        return;
    }

    books.splice(index, 1);

    saveData();
    renderBooks();
    updateSelects();
}

// ================= USUARIOS =================

function addUser() {
    let name = document.getElementById("userName").value;

    if (!name) {
        alert("Ingresa un nombre");
        return;
    }

    users.push({ name });

    saveData();
    renderUsers();
    updateSelects();

    document.getElementById("userName").value = "";

    alert("Usuario creado correctamente");
}

function renderUsers() {
    let list = document.getElementById("userList");
    list.innerHTML = "";

    users.forEach((user, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${user.name}
            <button onclick="editUser(${index})">Editar</button>
            <button onclick="deleteUser(${index})">Eliminar</button>
        `;

        list.appendChild(li);
    });
}

function editUser(index) {
    let newName = prompt("Nuevo nombre:", users[index].name);

    if (newName) {
        users[index].name = newName;

        saveData();
        renderUsers();
        updateSelects();
    }
}

function deleteUser(index) {
    users.splice(index, 1);

    saveData();
    renderUsers();
    updateSelects();
}

// ================= SELECTS =================

function updateSelects() {
    let bookSelect = document.getElementById("bookSelect");
    let userSelect = document.getElementById("userSelect");

    bookSelect.innerHTML = "";
    userSelect.innerHTML = "";

    books.forEach((book, index) => {
        if (book.available) {
            let option = document.createElement("option");
            option.value = index;
            option.text = book.title;
            bookSelect.appendChild(option);
        }
    });

    users.forEach((user, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.text = user.name;
        userSelect.appendChild(option);
    });
}

// ================= PRÉSTAMOS =================

function createLoan() {
    let bookIndex = document.getElementById("bookSelect").value;
    let userIndex = document.getElementById("userSelect").value;

    if (bookIndex === "" || userIndex === "") {
        alert("Selecciona libro y usuario");
        return;
    }

    let book = books[bookIndex];

    if (!book.available) {
        alert("Este libro ya está prestado");
        return;
    }

    book.available = false;

    loans.push({
        book: book.title,
        user: users[userIndex].name
    });

    saveData();
    renderLoans();
    renderBooks();
    updateSelects();
}

// ================= DEVOLUCIÓN =================

function returnBook(index) {
    let loan = loans[index];

    let book = books.find(b => b.title === loan.book);
    if (book) book.available = true;

    loans.splice(index, 1);

    saveData();
    renderLoans();
    renderBooks();
    updateSelects();

    alert("Libro devuelto correctamente");
}

// ================= LISTA PRÉSTAMOS =================

function renderLoans() {
    let list = document.getElementById("loanList");
    list.innerHTML = "";

    loans.forEach((loan, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${loan.book} → ${loan.user}
            <button onclick="returnBook(${index})">Devolver</button>
        `;

        list.appendChild(li);
    });
}

// ================= BUSCADOR =================

function searchBooks() {
    let text = document.getElementById("search").value.toLowerCase();
    let list = document.getElementById("bookList");
    list.innerHTML = "";

    books.forEach((book, index) => {
        if (book.title.toLowerCase().includes(text)) {
            let li = document.createElement("li");

            li.innerHTML = `
                <strong>${book.title}</strong> - ${book.author}
            `;

            list.appendChild(li);
        }
    });
}

// ================= INIT =================

renderBooks();
renderUsers();
renderLoans();
updateSelects();