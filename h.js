# 💡 JavaScript — Class 6: DOM Manipulation (In-Depth Lesson)

---

## 🎯 Learning Goals

By the end of this class, you’ll be able to:

- Understand what the **DOM (Document Object Model)** is  
- **Access**, **modify**, and **create** HTML elements dynamically  
- Change **styles**, **attributes**, and **content**  
- **Add** and **remove** elements using JavaScript  
- Prepare for interactive **Event Handling** (next class)

---

## 🧩 1️⃣ What is the DOM?

> DOM = how JavaScript connects with HTML.

When a webpage loads, your browser turns HTML into a **DOM tree**, where every tag (like `<h1>`, `<p>`, `<div>`) becomes an **object** that JS can access and modify.

Example:

```html
<p id="msg">Hello</p>
<button onclick="changeText()">Click</button>
```

```js
function changeText() {
  document.getElementById("msg").innerText = "Welcome!";
}
```

🧠 **Think:** The page changes instantly — no reload needed! That’s the DOM in action.

---

## 🔹 2️⃣ Selecting Elements

Before changing anything, we must **select** it.

### 📘 Common Selectors

| Method | Description | Example |
|--------|--------------|----------|
| `getElementById("id")` | Selects one element by ID | `document.getElementById("title")` |
| `getElementsByClassName("class")` | Selects all by class | `document.getElementsByClassName("item")` |
| `getElementsByTagName("tag")` | Selects all by tag | `document.getElementsByTagName("p")` |
| `querySelector("selector")` | First match (CSS-style) | `document.querySelector(".item")` |
| `querySelectorAll("selector")` | All matches | `document.querySelectorAll("li")` |

Example:
```js
let heading = document.querySelector("h1");
let items = document.querySelectorAll(".list-item");
```

---

## 🔹 3️⃣ Changing Content & Styles

Once we have the element, we can **update its text, HTML, and look**.

```js
let title = document.querySelector("h1");

// Change text
title.innerText = "New Title";

// Change HTML
title.innerHTML = "<em>Dynamic Title</em>";

// Change styles
title.style.color = "blue";
title.style.fontSize = "30px";
title.style.backgroundColor = "yellow";
```

---

## 🔹 4️⃣ Changing Attributes

We can also update image sources, links, or other element attributes.

```js
let img = document.querySelector("img");
img.src = "new-photo.jpg";
img.alt = "Updated picture";

let link = document.querySelector("a");
link.href = "https://example.com";
link.target = "_blank";
```

You can even use:
```js
element.setAttribute("id", "newId");
element.getAttribute("class");
```

---

## 🔹 5️⃣ Creating & Adding Elements

We can create new elements and add them to the page dynamically.

```js
let item = document.createElement("li");
item.innerText = "New Task";

let list = document.querySelector("ul");
list.appendChild(item);  // adds at the end
```

Other useful methods:
```js
parent.append()          // Adds at the end
parent.prepend()         // Adds at the beginning
parent.insertBefore(newEl, refEl); // Inserts before another element
```

Example:
```js
let div = document.createElement("div");
div.innerText = "Hello Students!";
document.body.prepend(div);
```

---

## 🔹 6️⃣ Removing Elements

Sometimes we need to delete something from the DOM.

```js
let item = document.querySelector("li");
item.remove();
```

Or:
```js
let list = document.querySelector("ul");
let lastItem = list.lastElementChild;
list.removeChild(lastItem);
```

---

## 🔹 7️⃣ Traversing the DOM

You can move through the DOM tree to access parents, children, or siblings.

```js
let list = document.querySelector("ul");

console.log(list.children);         // all child elements
console.log(list.firstElementChild); // first item
console.log(list.lastElementChild);  // last item
console.log(list.parentElement);     // parent of list
```

---

## 🧠 8️⃣ Mini Project – Dynamic Todo List

```html
<h2>My Tasks</h2>
<ul id="taskList"></ul>
<button id="addTask">Add Task</button>
```

```js
let count = 1;
let button = document.getElementById("addTask");

button.onclick = function() {
  let task = document.createElement("li");
  task.innerText = `Task ${count}`;
  document.getElementById("taskList").appendChild(task);
  count++;
};
```

✨ Each time you click, a new task appears dynamically.

---

## 🧩 9️⃣ Practice Tasks

Try these on your own:

1. Change the color of all `<p>` tags to red.  
2. Add a new `<div>` that says *“DOM is Fun!”* to the top of the body.  
3. Replace an existing image when a button is clicked.  
4. Create a button that removes the last `<li>` from a list.  
5. Add a paragraph that updates when you click it.

---

## ✨ Next Class Preview: **Events**

In the next class, we’ll explore:

- `addEventListener()`  
- Mouse & keyboard events  
- Handling user actions (click, input, hover)  
- Building a **fully interactive mini project**

