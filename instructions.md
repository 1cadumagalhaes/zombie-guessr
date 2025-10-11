Goal: build a pwa with svelte and daisyui that is a small quiz game where the user has to guess the game based on a zombie grunt sound. Users will have 4 random different choices. Users will be able to relisten the sound 3 times. Users will be able to guess on the first one without alternatives, which will give most points. Then second change they have options, last chance they only get 1 point. Lets make it scalable like 10, 5 and 1 points. We will have a scoreboard based on username, but fully on local storage. So users give their username, play the game and get points. Users will know their position on the scoreboard. Once users guess, we say if it is right or wrong, and show the right answer including an image of the zombie on the game. We will store one image and one sound. A game might have more than one zombie, so we might have repeated games. It doesnt really matter in that case.


this is a mvp, must fully work offline and be installable, internet is not a guarantee.

It should be simple:
- user adds their username, confirms
- user clicks play
- one button the user can click to play the sound
- one button to guess
- if its first time, no options, just text input
- otherwise, 4 options
- user can relisten 2 times, 3 times total
- if user guesses right, show a message, show the image of the zombie, show the points they got
- if user guesses wrong, show a message, show the image of the zombie. game ends after 3 wrong guesses
- show scoreboard with username and points, sorted by points
- if user keeps getting right, they keep playing until sounds are over.
- show scoreboard after game over or game win.
- we should show only the number of the current sound, not from total. Like 1, 2, 3...
- Dark mode only

We will use bun
No backend
Svelte, daisyui
PWA
Local storage for scoreboard and username
We will store sounds and images under assets/games/[game-name]/sound.mp3 and assets/games/[game-name]/image.jpg (or png)
We will have a script to create a games.json based on the folders under assets/games
games.json will be an array of objects with name, sound path and image path
We will import games.json and use it to load the games
