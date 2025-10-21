
document.getElementById("btn").addEventListener("click", () => {
  let list = document.getElementById("list");
  let fragment = document.createDocumentFragment();

  for (let i = 1; i <= 100; i++) {
    let li = document.createElement("li");
    li.textContent = `Serial ${i}`;
    fragment.appendChild(li);
  }

  list.appendChild(fragment);
});


