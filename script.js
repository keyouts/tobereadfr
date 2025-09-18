const bookInput = document.getElementById('bookTitle');
const tbrList = document.getElementById('tbrList');
let editMode = false;
let dragSrcIndex = null;

function getTBR() {
  return JSON.parse(localStorage.getItem('tbrList') || '[]');
}

function saveTBR(list) {
  localStorage.setItem('tbrList', JSON.stringify(list));
}

function addToTBR() {
  const title = bookInput.value.trim();
  if (!title) return;
  const list = getTBR();
  list.push(title);
  saveTBR(list);
  renderTBR();
  clearInput();
}

function clearInput() {
  bookInput.value = '';
}

function toggleEdit() {
  editMode = !editMode;
  renderTBR();
}

function deleteEntry(index) {
  const list = getTBR();
  list.splice(index, 1);
  saveTBR(list);
  renderTBR();
}

function renderTBR() {
  const list = getTBR();
  tbrList.innerHTML = list.length === 0
    ? '<em>Aucun livre dans votre liste à lire pour le moment.</em>'
    : '';

  list.forEach((title, index) => {
    const entry = document.createElement('div');
    entry.className = 'tbr-entry';
    entry.draggable = true;
    entry.dataset.index = index;
    entry.style.marginBottom = '1rem';
    entry.style.padding = '0.5rem';
    entry.style.border = '1px solid #ccc';
    entry.style.borderRadius = '6px';
    entry.style.backgroundColor = '#f9f9f9';

    const text = document.createElement('div');
    text.textContent = `📖 ${title}`;
    entry.appendChild(text);

    entry.addEventListener('dragstart', () => {
      dragSrcIndex = index;
      entry.classList.add('dragging');
    });

    entry.addEventListener('dragend', () => {
      entry.classList.remove('dragging');
    });

    entry.addEventListener('dragover', (e) => {
      e.preventDefault();
    });

    entry.addEventListener('drop', () => {
      const list = getTBR();
      const draggedItem = list[dragSrcIndex];
      list.splice(dragSrcIndex, 1);
      list.splice(index, 0, draggedItem);
      saveTBR(list);
      renderTBR();
    });

    if (editMode) {
      const delBtn = document.createElement('button');
      delBtn.className = 'delete-btn';
      delBtn.textContent = 'Supprimer';
      delBtn.style.marginTop = '0.5rem';
      delBtn.style.padding = '0.4rem 0.8rem';
      delBtn.style.border = 'none';
      delBtn.style.borderRadius = '4px';
      delBtn.style.backgroundColor = '#d9534f';
      delBtn.style.color = '#fff';
      delBtn.style.cursor = 'pointer';
      delBtn.onclick = () => deleteEntry(index);
      entry.appendChild(delBtn);
    }

    tbrList.appendChild(entry);
  });
}

renderTBR();

