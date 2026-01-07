// UC01 - Adicionar Item
function addItem() {
  const name = document.getElementById("itemName").value;

  if (name === "") {
    alert("Introduza um nome para o item.");
    return;
  }

  const items = JSON.parse(localStorage.getItem("items")) || [];
  items.push(name);
  localStorage.setItem("items", JSON.stringify(items));

  document.getElementById("itemName").value = "";
  refreshList();
}

// UC02 - Listar Itens (alert)
function showInventory() {
  const items = JSON.parse(localStorage.getItem("items")) || [];

  if (items.length === 0) {
    alert("O inventário está vazio.");
  } else {
    alert("Inventário:\n- " + items.join("\n- "));
  }
}

// UC03 - Editar Item
function editItem(index) {
  const items = JSON.parse(localStorage.getItem("items"));
  const newName = prompt("Novo nome:", items[index]);

  if (newName && newName !== "") {
    items[index] = newName;
    localStorage.setItem("items", JSON.stringify(items));
    refreshList();
  }
}

// UC04 - Remover Item
function removeItem(index) {
  const items = JSON.parse(localStorage.getItem("items"));
  items.splice(index, 1);
  localStorage.setItem("items", JSON.stringify(items));
  refreshList();
}

// Atualizar lista UL
function refreshList() {
  const items = JSON.parse(localStorage.getItem("items")) || [];
  const list = document.getElementById("itemList");
  list.innerHTML = "";

  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item}
      <button onclick="editItem(${index})">Editar</button>
      <button onclick="removeItem(${index})">Remover</button>
    `;
    list.appendChild(li);
  });
}

// Inicialização
refreshList();
