# rock-paper-scissors-game
A browser-based Rock Paper Scissors game, built from scratch with HTML, CSS, and JavaScript — pixel-art style, playable against the computer.

About this project

This is my first full game built from the ground up: the design, the layout, and the game logic. I designed the UI in Figma first, then implemented it myself in HTML/CSS, and built the JavaScript game logic largely on my own — using AI only as a guide for the trickier JavaScript parts, not to generate the project for me.

It took about 4 days total between design and coding, and it's the thing I'm most proud of in this project — going from a blank Figma file to something actually playable in the browser.

Features
Landing page with a Start Game button and a Rules popup explaining how the game works
Time-of-day backgrounds — the game background changes automatically (morning, sunrise, sunset, night) based on the player's current time
Full round flow: pick a move → the human hand pose updates → a short "Computer is thinking…" moment → the robot reveals its move → the result appears
Win / Lose / Draw detection based on the actual choices made each round, not on the running score
Live scoreboard that tracks the player vs. the computer across rounds
Restart (resets the score and returns to the fight screen) and Continue (keeps the score, returns to the fight screen) options after every round
Exit button to leave the game and return to the landing page
Tech stack
HTML5
CSS3 (custom pixel-art styling, no framework)
Vanilla JavaScript (no libraries)
Designed in Figma
Project structure
rock-paper-scissors/
├── assets/
│   ├── design/      # Figma exports / reference designs
│   ├── fonts/        # Pixel font used throughout the UI
│   └── images/       # Hand poses, RPS icons, backgrounds
├── script/
│   └── script.js      # Game logic: choices, computer turn, scoring, screen state
├── style/
│   └── style.css      # Layout, pixel-art styling, time-of-day backgrounds
├── index.html         # Landing page
├── startGame.html      # Main game screen
└── README.md
How to run it
Clone or download this repository.
Open index.html in your browser (or run it through a local server like VS Code's Live Server extension for the best experience).
Click Start Game and play!
Known limitations / what's next

This was a learning project first, so a few things are still rough around the edges:

Not yet responsive — currently designed for desktop screen sizes, mobile/tablet layouts aren't supported yet
Spacing and sizing need polishing in a few places, especially around the result buttons and choice icons
Match summary screen — a "you won the overall match" recap when exiting or restarting isn't implemented yet
What I learned

This project pushed me to actually understand how the DOM works — showing and hiding elements based on game state, capturing user input with event listeners, and structuring win/lose/draw logic cleanly instead of copy-pasting the same code for every outcome. It's rough in places, but everything in it is something I understand, which matters more to me than it looking perfect.