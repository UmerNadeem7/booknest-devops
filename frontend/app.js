const list = document.getElementById('bookList');
const statusBox = document.getElementById('status');
let allBooks = [];

async function checkStatus() {
  try {
    const r = await fetch('/api/health');
    const d = await r.json();
    statusBox.textContent = d.database === 'connected'
      ? 'Backend + Database Connected'
      : 'Backend connected, database not ready';
  } catch (e) {
    statusBox.textContent = 'Backend not connected';
  }
}

function showBooks(books) {
  list.innerHTML = '';
  books.forEach(b => {
    const li = document.createElement('li');
    li.innerHTML = `<span><b>${b.title}</b> by ${b.author}</span>`;
    const btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.className = 'del';
    btn.onclick = async () => {
      await fetch('/api/books/' + b.id, { method: 'DELETE' });
      loadBooks();
    };
    li.appendChild(btn);
    list.appendChild(li);
  });
}

async function loadBooks() {
  const r = await fetch('/api/books');
  allBooks = await r.json();
  showBooks(allBooks);
}

document.getElementById('addBookBtn').onclick = async () => {
  const title = document.getElementById('bookTitle').value.trim();
  const author = document.getElementById('bookAuthor').value.trim();
  if (!title || !author) { alert('Please write title and author'); return; }
  await fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author })
  });
  document.getElementById('bookTitle').value = '';
  document.getElementById('bookAuthor').value = '';
  loadBooks();
};

document.getElementById('searchBox').oninput = (e) => {
  const q = e.target.value.toLowerCase();
  showBooks(allBooks.filter(b =>
    b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)));
};

checkStatus();
loadBooks();
