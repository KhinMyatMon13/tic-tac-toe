# Tic-Tac-Toe

A two-player Tic-Tac-Toe game built with **React 19** and **Vite**. Players can set their own names, take turns on a 3×3 board, review every move in a live log, and start a rematch as soon as a game ends.

| Gameplay | Game over |
| --- | --- |
| ![Gameplay screenshot](./screenshots/game-play.png) | ![Game over screenshot](./screenshots/game-over.png) |

> Save your two screenshots in a `screenshots/` folder as `game-play.png` and `game-over.png`, or update the paths above.

## Features

- **Two-player local play**: Player 1 (X) and Player 2 (O) take turns on the same device
- **Editable player names**: click **Edit** next to a player to rename them
- **Active player highlight**: the current player's panel is outlined so it's clear whose turn it is
- **Win and draw detection**: every winning combination is checked after each move
- **Game over screen**: announces the winner (or a draw) and offers a **Rematch!** button
- **Move log**: lists every move in order (for example, `X selected 0,2`), shown as row,column
- **Themed UI**: warm yellow and charcoal design with a hand-drawn X/O background

## Tech Stack

- [React 19](https://react.dev/): UI and state management with hooks
- [Vite 4](https://vitejs.dev/) with `@vitejs/plugin-react`: dev server and build tool
- [ESLint](https://eslint.org/) with the React, React Hooks, and React Refresh plugins: linting
- CSS: custom styling

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git

# Move into the project folder
cd <your-repo-name>

# Install dependencies
npm install
```

### Run locally

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint on all `.js` and `.jsx` files |

## How to Play

1. Player 1 plays **X** and goes first; Player 2 plays **O**.
2. Click any empty square on your turn to place your symbol.
3. The first player to get **three in a row** (horizontally, vertically, or diagonally) wins.
4. If all nine squares are filled with no winner, the game is a draw.
5. Click **Rematch!** on the game over screen to play again.
6. To use custom names, click **Edit** beside a player's name, type the new name, and save.

## Project Structure

```
src/
├── assets/                    # Images and static files
├── components/
│   ├── GameBoard.jsx          # 3×3 board and square selection
│   ├── GameOver.jsx           # Winner / draw overlay with rematch button
│   ├── Log.jsx                # Move history list
│   ├── Players.jsx            # Player names, symbols, and edit controls
│   └── winning-combinations.jsx  # All winning line combinations
├── App.jsx                    # Root component and game state
├── index.css                  # Global styles
└── index.jsx                  # App entry point
```

## What I Learned

- Managing game state with `useState` and lifting state up between components
- Deriving the board, active player, and winner from a single history of turns instead of storing duplicate state
- Checking win conditions against a list of winning combinations
- Conditional rendering for the game over screen and editable player names
- Splitting a React app into small, reusable components

## Future Improvements

- [ ] Score tracking across multiple rounds
- [ ] Highlight the winning line
- [ ] Play against the computer
- [ ] Mobile-friendly layout
- [ ] Deploy to GitHub Pages, Netlify, or Vercel

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built by **<Your Name>**. Feel free to open an issue or connect on [LinkedIn](https://www.linkedin.com/in/<your-handle>).
