# Markdown to HTML Converter

A responsive, vanilla JavaScript web application that parses standard Markdown text and live-converts it into both raw HTML code and a visually rendered preview. Built as part of the freeCodeCamp JavaScript Algorithms and Data Structures curriculum, this app relies heavily on Regular Expressions (RegEx) to identify and transform Markdown syntax on the fly.

## 🔗 Live Preview

**[Click here to view the Live Preview of the Markdown Converter](#)** *(https://lowkeyelonmusk.github.io/md-to-html/)*

## 🚀 Features

*   **Real-Time Conversion:** Listens to input events and instantly translates Markdown into HTML as you type.
*   **Dual Output Display:** Simultaneously displays the raw, formatted HTML string alongside a visually rendered preview of the content.
*   **RegEx Powered Parsing:** Uses a custom array of regular expression rules to match and replace text elements efficiently.
*   **Responsive UI:** Implements a mobile-first design that shifts to a side-by-side flexbox layout on wider screens.

## 📝 Supported Markdown Syntax

The converter currently supports the following standard Markdown elements:

*   **Headings (H1 - H6):** `# Heading 1` to `###### Heading 6`
*   **Bold Text:** `**bold**` or `__bold__`
*   **Italic Text:** `*italic*` or `_italic_`
*   **Links:** `[Link Text](https://url.com)`
*   **Images:** `![Alt Text](image-source.jpg)`
*   **Blockquotes:** `> This is a quote`

## 🛠️ Technologies Used

*   **HTML5:** Semantic structure, textareas, and output containers.
*   **CSS3:** Flexbox layout, media queries (`@media (min-width: 600px)`), and clean visual styling.
*   **JavaScript (ES6+):** 
    *   DOM Manipulation (`textContent`, `innerHTML`)
    *   Event Listeners (`input`)
    *   Regular Expressions (`RegExp`, `.replace()`, `.test()`, `.filter()`)
    *   String manipulation

## 📂 Project Structure

```text
├── index.html   # HTML layout and data containers
├── styles.css   # Custom CSS styling and responsive layout rules
├── script.js    # RegEx parsing logic and DOM rendering
└── readme.md    # Documentation and usage guide
```

## 💻 Getting Started

To run this project locally:

1. Clone or download this repository to your local computer.
2. Verify that `index.html`, `styles.css`, and `script.js` are located in the same directory.
3. Open `index.html` in your web browser.
4. Type standard Markdown into the **Markdown Input** text area and watch the raw HTML and rendered visual preview update automatically.

## 🏆 Acknowledgements

*   Project requirements provided by [freeCodeCamp](https://www.freecodecamp.org/).