# 🦄 Unicorn Run

A browser game similar to Google's offline dinosaur game. Built with React and Vite showing my daughtre how to vibe code with AI. She came up with the idea, I helped with setup + how to prompt.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── game/
│   ├── components/       # Game UI components
│   │   ├── GameCanvas.jsx    # Main canvas (drawing area)
│   │   ├── GameOver.jsx      # Game over screen
│   │   └── ScoreDisplay.jsx  # Score display
│   ├── hooks/
│   │   └── useGameLoop.js    # Game loop (requestAnimationFrame)
│   ├── constants.js         # Game settings (gravity, speed, etc.)
│   ├── UnicornRun.jsx       # Main game component
│   └── index.js
├── App.jsx
└── main.jsx
```

## Suggested Libraries (Optional)

For learning, the skeleton uses **only React + Vite** — no extra game libraries. As you build, you might add:

| Library | Purpose | When to use |
|---------|---------|-------------|
| **None** | Canvas API + `requestAnimationFrame` | Start here! Learn how games work from scratch |
| [howler.js](https://howlerjs.com/) | Sound effects & music | Add jump sounds, background music |
| [zustand](https://github.com/pmndrs/zustand) | Game state | If state gets complex (scores, settings) |
| [PixiJS](https://pixijs.com/) | 2D WebGL rendering | If you want sprites, animations, particles |
| [Phaser](https://phaser.io/) | Full game framework | If you want physics, scenes, tilemaps |

**Recommendation:** Build the core game with plain Canvas first. Add howler.js for sound when the game feels playable.

## Game Design (Like Chrome Dino)

- **Player:** Unicorn runs automatically
- **Jump:** Press Space to avoid obstacles
- **Obstacles:** Cacti, rocks, or clouds moving toward the unicorn
- **Score:** Increases over time; high score saved in `localStorage`
- **Game Over:** When unicorn hits an obstacle → restart

## Next Steps

1. Implement the game loop in `GameCanvas.jsx` and `useGameLoop.js`
2. Draw the unicorn (rectangle or emoji for now!)
3. Spawn obstacles and move them left
4. Add jump with gravity
5. Collision detection
6. Score and high score
7. Sound effects (optional)

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
