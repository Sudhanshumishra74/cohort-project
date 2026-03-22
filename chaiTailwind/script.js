document.addEventListener("DOMContentLoaded", () => {

  const utilities = {
    // Background colors
    "bg-red": "background-color: red;",
    "bg-blue": "background-color: blue;",
    "bg-green": "background-color: green;",
    "bg-white": "background-color: white;",
    "bg-gray": "background-color: #f5f5f5;",
    "bg-dark": "background-color: #222;",

    // Text colors
    "text-white": "color: white;",
    "text-black": "color: black;",
    "text-gray": "color: #555;",

    // Padding
    "p-10": "padding: 10px;",
    "p-20": "padding: 20px;",
    "p-30": "padding: 30px;",
    "p-40": "padding: 40px;",

    // Margin
    "m-10": "margin: 10px;",
    "m-20": "margin: 20px;",
    "m-30": "margin: 30px;",
    "m-40": "margin: 40px;",
    "mt-20": "margin-top: 20px;",
    "mb-20": "margin-bottom: 20px;",

    // Border
    "border": "border: 1px solid black;",
    "rounded": "border-radius: 10px;",

    // Typography
    "text-sm": "font-size: 12px;",
    "text-lg": "font-size: 20px;",
    "text-xl": "font-size: 24px;",
    "text-2xl": "font-size: 32px;",
    "text-3xl": "font-size: 40px;",
    "font-bold": "font-weight: bold;",
    "text-center": "text-align: center;",

    // Width / Height
    "w-100": "width: 100px;",
    "w-full": "width: 100%;",
    "h-100": "height: 100px;",
    "h-screen": "height: 100vh;",

    // Layout
    "container": "max-width: 1200px; margin: 0 auto;",

    // Flex
    "flex": "display: flex;",
    "flex-col": "flex-direction: column;",
    "justify-center": "justify-content: center;",
    "justify-between": "justify-content: space-between;",
    "justify-around": "justify-content: space-around;",
    "items-center": "align-items: center;",
    "items-start": "align-items: flex-start;",
    "items-end": "align-items: flex-end;",

    // Buttons
    "btn": "padding: 10px 20px; border-radius: 8px; cursor: pointer;",
    "btn-blue": "background-color: blue; color: white;",
    "btn-red": "background-color: red; color: white;",

    // Hover (escaped :)
    "hover\\:bg-red:hover": "background-color: red;",
    "hover\\:bg-blue:hover": "background-color: blue;",
    "hover\\:text-white:hover": "color: white;"
  };

  let css = "";

  for (let className in utilities) {
    css += `.${className} { ${utilities[className]} }`;
  }

  const style = document.createElement("style");
  style.textContent = css;

  document.head.appendChild(style);

});