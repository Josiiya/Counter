# Counter

A simple counter app that runs in your web browser. Click a button to count up or down.

## Features

- **Add** raises the count by 1.
- **Minus** lowers the count by 1. The count can go below zero.
- The number is **green** when the count is even (including 0) and **red** when it is odd.
- The browser tab title shows the current count, so you can see it while on another tab.

## Getting started

You need [Node.js](https://nodejs.org/) version 20.19 or later in the 20.x line, or 22.12 or later.

1. Open a terminal in the project folder.
2. Install the required packages (first time only):

   ```bash
   npm install
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

4. Open the address shown in the terminal (usually <http://localhost:5173>) in your browser.

To stop the app, press `Ctrl+C` in the terminal.

## How to use

1. The counter starts at **0**.
2. Click **Add** or **Minus** to change the number.

The count is not saved. Refreshing or closing the page resets it to 0.
