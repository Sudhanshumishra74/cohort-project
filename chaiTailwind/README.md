# ⚡ Utility CSS Engine (JavaScript Practice Project)

This project is a **JavaScript practice exercise** where I built a small utility-based CSS system inspired by Tailwind CSS.

The main goal is to **improve JavaScript skills** by dynamically generating and injecting CSS into the browser.

---

## 🎯 Purpose

This project focuses on:

* Practicing **DOM manipulation**
* Understanding **JavaScript objects and loops**
* Learning how to **generate CSS dynamically**
* Exploring how utility-first CSS works at a basic level

---

## 🧠 What I Learned

* How to use `DOMContentLoaded` properly
* How to loop through objects in JavaScript
* How to create and inject `<style>` tags dynamically
* How CSS selectors work (including pseudo-classes like `:hover`)
* How frameworks like Tailwind are structured internally (at a basic level)

---

## ⚙️ How It Works

1. Define utility classes in JavaScript:

```js id="u6x9f2"
const utilities = {
  "bg-blue": "background-color: blue;",
  "p-20": "padding: 20px;"
};
```

2. Convert them into CSS using a loop:

```js id="c5k2gq"
for (let className in utilities) {
  css += `.${className} { ${utilities[className]} }`;
}
```

3. Inject the CSS into the page:

```js id="w9x3dn"
const style = document.createElement("style");
style.textContent = css;
document.head.appendChild(style);
```

---

## 💻 Example Usage

```html id="d8b7xt"
<div class="bg-blue p-20 text-white">
  Hello World
</div>
```

---

## ✨ Features

* Basic utility classes (color, spacing, flex, etc.)
* Hover support (`hover:bg-red`)
* Simple layout system using flexbox
* Button and typography utilities

---

## ⚠️ Limitations

This is a **practice project**, so:

* ❌ No responsive design
* ❌ No dynamic values (e.g., `p-15` won't work)
* ❌ No performance optimization
* ❌ Not suitable for production use

---

## 🧪 Why This Project Matters

Instead of just using frameworks, this project helps understand:

* What happens behind the scenes in CSS frameworks
* How JavaScript can control styling
* How to think like a developer, not just a user of tools

---

## 🚀 Future Improvements (Practice Ideas)

* Generate utilities dynamically (e.g., `p-${value}`)
* Add responsive breakpoints (`md:`, `lg:`)
* Parse class names from the DOM automatically
* Build a mini JIT (Just-In-Time) system

---

## 🧑‍💻 Author

Built as a **JavaScript learning project** to improve problem-solving and understand real-world tools like Tailwind CSS.

---

## 📄 License

Free to use for learning and experimentation.
