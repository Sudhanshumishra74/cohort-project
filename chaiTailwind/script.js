document.addEventListener("DOMContentLoaded", () => {

  const utilities = {
    // Background colors
    "bg-red": "background-color: red;",
    "bg-blue": "background-color: blue;",
    "bg-green": "background-color: green;",
    "bg-white": "background-color: white;",
    "bg-gray": "background-color: #f5f5f5;",
    "bg-dark": "background-color: #222;",
    "bg-light": "background-color: #eee;",  
    "bg-primary": "background-color: #007bff;",
    "bg-secondary": "background-color: #6c757d;",
    "bg-success": "background-color: #28a745;",
    "bg-danger": "background-color: #dc3545;",
    "bg-warning": "background-color: #ffc107;",
    "bg-info": "background-color: #17a2b8;",
    "bg-purple": "background-color: #6f42c1;",
    "bg-pink": "background-color: #e83e8c;",
    "bg-orange": "background-color: #fd7e14;",
    "bg-yellow": "background-color: #ffc107;",
    "bg-teal": "background-color: #20c997;",
    "bg-indigo": "background-color: #6610f2;",
    "bg-cyan": "background-color: #17a2b8;",
    "bg-lime": "background-color: #28a745;",
    "bg-brown": "background-color: #8b4513;",
    "bg-gradient": "background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);",

    // Text colors
    "text-white": "color: white;",
    "text-black": "color: black;",
    "text-gray": "color: #555;",
    "text-red": "color: red;",
    "text-blue": "color: blue;",
    "text-green": "color: green;",
    "text-primary": "color: #007bff;",
    "text-secondary": "color: #6c757d;",
    "text-success": "color: #28a745;",
    "text-danger": "color: #dc3545;",
    "text-warning": "color: #ffc107;",
    "text-info": "color: #17a2b8;",
    "text-purple": "color: #6f42c1;",
    "text-pink": "color: #e83e8c;",
    "text-orange": "color: #fd7e14;",
    "text-yellow": "color: #ffc107;",
    "text-teal": "color: #20c997;",
    "text-indigo": "color: #6610f2;",
    "text-cyan": "color: #17a2b8;",
    "text-lime": "color: #28a745;",
    "text-brown": "color: #8b4513;",

    // Padding
    "p-10": "padding: 10px;",
    "p-20": "padding: 20px;",
    "p-30": "padding: 30px;",
    "p-40": "padding: 40px;",
    "pt-20": "padding-top: 20px;",
    "pb-20": "padding-bottom: 20px;",   
      "pl-20": "padding-left: 20px;",
      "pr-20": "padding-right: 20px;",

    // Margin
    "m-10": "margin: 10px;",
    "m-20": "margin: 20px;",
    "m-30": "margin: 30px;",
    "m-40": "margin: 40px;",
    "mt-20": "margin-top: 20px;",
    "mb-20": "margin-bottom: 20px;",
    "ml-20": "margin-left: 20px;",
    "mr-20": "margin-right: 20px;",
    "mx-20": "margin-left: 20px; margin-right: 20px;",
    "my-20": "margin-top: 20px; margin-bottom: 20px;",

    // Border
    "border": "border: 1px solid black;",
    "rounded": "border-radius: 10px;",
    "rounded-full": "border-radius: 50%;",
    "border-red": "border-color: red;",
    "border-blue": "border-color: blue;",
    "border-green": "border-color: green;",
    "border-gray": "border-color: #ccc;",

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
    "max-w-500": "max-width: 500px;",
    "max-h-300": "max-height: 300px;",

    // Layout
    "container": "max-width: 1200px; margin: 0 auto;",
    "grid": "display: grid;",
    "grid-cols-2": "grid-template-columns: repeat(2, 1fr);",
    "grid-cols-3": "grid-template-columns: repeat(3, 1fr);",
    "gap-10": "gap: 10px;",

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
    "btn-green": "background-color: green; color: white;",
    "btn-gray": "background-color: gray; color: white;",

    "btn-purple": "background-color: #6f42c1; color: white;",
    "btn-pink": "background-color: #e83e8c; color: white;",
    "btn-orange": "background-color: #fd7e14; color: white;",

    // Hover (escaped :)
    "hover\\:bg-red:hover": "background-color: red;",
    "hover\\:bg-blue:hover": "background-color: blue;",
    "hover\\:text-white:hover": "color: white;",
    "hover\\:text-black:hover": "color: black;",
    "hover\\:border-red:hover": "border-color: red;",
    "hover\\:bg-purple:hover": "background-color: #6f42c1;",
    "hover\\:bg-pink:hover": "background-color: #e83e8c;",
    "hover\\:bg-orange:hover": "background-color: #fd7e14;",
    "hover\\:bg-teal:hover": "background-color: #20c997;",
    "hover\\:bg-indigo:hover": "background-color: #6610f2;",
  };

  let css = "";

  for (let className in utilities) {
    css += `.${className} { ${utilities[className]} }`;
  }

  const style = document.createElement("style");
  style.textContent = css;

  document.head.appendChild(style);

});