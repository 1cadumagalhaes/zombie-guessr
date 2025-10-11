<script>
	import { onMount } from 'svelte';
	import { username, score, gameState, currentRound, lives, listensLeft, saveScore, getUserRank, mergedScoreboard, isOnline, syncScoreboards, gameLog } from '$lib/store.js';
	import games from '$lib/games.json';
	
	console.log('Games loaded:', games);
	
	let currentGame = null;
	let gameOptions = [];
	let userGuess = '';
	let showResult = false;
	let isCorrect = false;
	let audio = null;
	let guessAttempt = 1;
	let showGuessInput = false;
	let showOptions = false;
	let usedGames = [];
	let lastPoints = 0;
	let currentRoundLog = { sound: '', soundPlays: 0, answer: '', correct: false };
	
	$: userRank = $username ? getUserRank($username, $mergedScoreboard) : 0;
	$: if ($gameState === 'gameover') {
		syncScoreboards();
	}
	
	onMount(() => {
		syncScoreboards();
	});
	
	function formatGameName(name) {
		return name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
	}
	
	function normalizeForComparison(text) {
		return text.toLowerCase()
			.replace(/[_\s]+/g, '')  // Remove underscores and spaces
			.replace(/\d+$/, '')     // Remove trailing numbers
			.replace(/[^\w]/g, '');  // Remove special characters
	}
	
	function startGame() {
		console.log('Starting game, games available:', games.length);
		if (!$username.trim()) return;
		if (games.length === 0) {
			alert('No games available! Add some game assets first.');
			return;
		}
		$gameState = 'playing';
		$score = 0;
		$currentRound = 1;
		$lives = 1;
		$gameLog = [];
		usedGames = [];
		nextRound();
	}
	
	function nextRound() {
		console.log('nextRound called, games.length:', games.length);
		if (games.length === 0) {
			alert('No games available!');
			$gameState = 'username';
			return;
		}
		
		const availableGames = games.filter(g => !usedGames.includes(g.name));
		console.log('availableGames:', availableGames);
		if (availableGames.length === 0) {
			endGame(true);
			return;
		}
		
		currentGame = availableGames[Math.floor(Math.random() * availableGames.length)];
		console.log('currentGame selected:', currentGame);
		usedGames.push(currentGame.name);
		
		gameOptions = [currentGame.name];
		const uniqueGameNames = [...new Set(games.map(g => g.name))];
		
		while (gameOptions.length < 4 && gameOptions.length < uniqueGameNames.length) {
			const randomGame = games[Math.floor(Math.random() * games.length)];
			if (!gameOptions.includes(randomGame.name)) {
				gameOptions.push(randomGame.name);
			}
		}
		
		// If we have fewer than 4 unique games, add some fake options
		if (gameOptions.length < 4) {
			const fakeOptions = ['call_of_duty', 'dead_rising', 'project_zomboid', 'dying_light', 'state_of_decay'];
			while (gameOptions.length < 4) {
				const fakeOption = fakeOptions[Math.floor(Math.random() * fakeOptions.length)];
				if (!gameOptions.includes(fakeOption)) {
					gameOptions.push(fakeOption);
				}
			}
		}
		
		gameOptions = gameOptions.sort(() => Math.random() - 0.5);
		console.log('gameOptions:', gameOptions);
		
		$listensLeft = 3;
		guessAttempt = 1;
		userGuess = '';
		showResult = false;
		showGuessInput = false;
		showOptions = false;
		currentRoundLog = { sound: currentGame.name, soundPlays: 0, answer: '', correct: false };
		
		if (audio) {
			audio.pause();
			audio = null;
		}
		console.log('nextRound completed');
	}
	
	function playSound() {
		if ($listensLeft <= 0) return;
		
		if (audio) {
			audio.pause();
		}
		
		audio = new Audio(currentGame.sound);
		audio.play();
		$listensLeft--;
		currentRoundLog.soundPlays++;
	}
	
	function makeGuess(guess = null, isFromOptions = false) {
		const finalGuess = guess || userGuess.trim();
		if (!finalGuess) return;
		
		const normalizedGuess = normalizeForComparison(finalGuess);
		const normalizedAnswer = normalizeForComparison(currentGame.name);
		isCorrect = normalizedGuess === normalizedAnswer;
		showResult = true;
		
		currentRoundLog.answer = finalGuess;
		currentRoundLog.correct = isCorrect;
		$gameLog = [...$gameLog, currentRoundLog];
		
		let points = 0;
		if (isCorrect) {
			if (isFromOptions) {
				// Options: 5, 3, 1 points
				if ($listensLeft === 2) points = 5;
				else if ($listensLeft === 1) points = 3;
				else points = 1;
			} else {
				// Guess: 10, 5, 1 points
				if ($listensLeft === 2) points = 10;
				else if ($listensLeft === 1) points = 5;
				else points = 1;
			}
			$score += points;
			lastPoints = points;
		}
		
		if (isCorrect) {
			setTimeout(() => {
				$currentRound++;
				nextRound();
			}, 3000);
		} else {
			$lives--;
			if ($lives <= 0) {
				setTimeout(() => endGame(false), 3000);
			} else {
				setTimeout(() => {
					$currentRound++;
					nextRound();
				}, 3000);
			}
		}
	}
	
	function showGuessForm() {
		showGuessInput = true;
		showOptions = false;
	}
	
	function showOptionsForm() {
		showOptions = true;
		showGuessInput = false;
	}
	
	function endGame(won) {
		console.log('endGame called, gameLog:', $gameLog);
		saveScore($username, $score, $gameLog);
		$gameState = 'gameover';
	}
	
	function resetGame() {
		$gameState = 'username';
		$username = '';
		$score = 0;
		$currentRound = 1;
		$lives = 1;
		if (audio) {
			audio.pause();
			audio = null;
		}
	}
</script>

<main class="min-h-screen p-4 flex flex-col items-center justify-center">
	<h1 class="text-4xl font-bold mb-8 text-center">🧟 Zombie Guessr</h1>
	
	{#if $gameState === 'username'}
		<div class="card w-96 bg-base-200 shadow-xl">
			<div class="card-body">
				<h2 class="card-title">Enter Your Username</h2>
				<input 
					type="text" 
					placeholder="Username" 
					class="input input-bordered w-full" 
					bind:value={$username}
					on:keydown={(e) => e.key === 'Enter' && startGame()}
				/>
				<div class="card-actions justify-end">
					<button class="btn btn-primary" on:click={() => {
						console.log('Button clicked, username:', $username);
						startGame();
					}} disabled={!$username.trim()}>
						Start Game
					</button>
				</div>
			</div>
		</div>
		
		{#if $mergedScoreboard.length > 0}
			<div class="card w-96 bg-base-200 shadow-xl mt-4">
				<div class="card-body">
					<h3 class="card-title">
						Scoreboard 
						<div class="badge {$isOnline ? 'badge-success' : 'badge-warning'}">
							{$isOnline ? 'Online' : 'Offline'}
						</div>
					</h3>
					<div class="overflow-x-auto">
						<table class="table table-sm">
							<thead>
								<tr>
									<th>Rank</th>
									<th>Username</th>
									<th>Score</th>
								</tr>
							</thead>
							<tbody>
								{#each $mergedScoreboard.slice(0, 10) as entry, i}
									<tr>
										<td>{i + 1}</td>
										<td>{entry.username}</td>
										<td>{entry.score}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		{/if}
	{/if}
	
	{#if $gameState === 'playing'}
		<div class="card w-96 bg-base-200 shadow-xl">
			<div class="card-body text-center">
				<div class="stats stats-horizontal mb-4">
					<div class="stat">
						<div class="stat-title">Round</div>
						<div class="stat-value text-2xl">{$currentRound}</div>
					</div>
					<div class="stat">
						<div class="stat-title">Score</div>
						<div class="stat-value text-2xl">{$score}</div>
					</div>
					<div class="stat">
						<div class="stat-title">Lives</div>
						<div class="stat-value text-2xl">{'❤️'.repeat($lives)}</div>
					</div>
				</div>
				
				{#if !showResult}
					<button 
						class="btn btn-secondary mb-4" 
						on:click={playSound}
						disabled={$listensLeft <= 0}
					>
						Play Sound ({$listensLeft} left)
					</button>
					
					{#if !showGuessInput && !showOptions}
						<div class="flex gap-2 justify-center">
							<button class="btn btn-primary" on:click={showGuessForm} disabled={$listensLeft === 3}>
								Guess{$listensLeft < 3 ? ` (${$listensLeft === 2 ? '10' : $listensLeft === 1 ? '5' : '1'} pts)` : ''}
							</button>
							<button class="btn btn-outline" on:click={showOptionsForm} disabled={$listensLeft === 3}>
								See Options{$listensLeft < 3 ? ` (${$listensLeft === 2 ? '5' : $listensLeft === 1 ? '3' : '1'} pts)` : ''}
							</button>
						</div>
					{/if}
					
					{#if showGuessInput}
						<input 
							type="text" 
							placeholder="Guess the game..." 
							class="input input-bordered w-full mb-4" 
							bind:value={userGuess}
							on:keydown={(e) => e.key === 'Enter' && makeGuess()}
						/>
						<div class="flex gap-2 justify-center">
							<button class="btn btn-primary" on:click={() => makeGuess()}>
								Submit Guess
							</button>
							<button class="btn btn-ghost" on:click={() => showGuessInput = false}>
								Cancel
							</button>
						</div>
					{/if}
					
					{#if showOptions}
						<div class="grid grid-cols-1 gap-2 mb-4">
							{#each gameOptions as option}
								<button 
									class="btn btn-outline" 
									on:click={() => makeGuess(option, true)}
								>
									{formatGameName(option)}
								</button>
							{/each}
						</div>
						<button class="btn btn-ghost" on:click={() => showOptions = false}>
							Cancel
						</button>
					{/if}
				{:else}
					<div class="text-center">
						<h3 class="text-2xl mb-4">
							{isCorrect ? 'Correct!' : 'Wrong!'}
						</h3>
						<p class="mb-4">The answer was: <strong>{formatGameName(currentGame.name)}</strong></p>
						<img src={currentGame.image} alt={currentGame.name} class="w-48 h-48 object-cover mx-auto rounded" />
						{#if isCorrect}
							<p class="mt-4 text-green-400">
								+{lastPoints} points!
							</p>
						{/if}
					</div>
				{/if}
			</div>
		</div>
	{/if}
	
	{#if $gameState === 'gameover'}
		<div class="card w-96 bg-base-200 shadow-xl">
			<div class="card-body text-center">
				<h2 class="card-title justify-center">Game Over!</h2>
				<div class="stats stats-vertical mb-4">
					<div class="stat">
						<div class="stat-title">Final Score</div>
						<div class="stat-value">{$score}</div>
					</div>
					<div class="stat">
						<div class="stat-title">Your Rank</div>
						<div class="stat-value">#{userRank}</div>
					</div>
				</div>
				
				<div class="card-actions justify-center">
					<button class="btn btn-primary" on:click={resetGame}>
						Play Again
					</button>
				</div>
			</div>
		</div>
		
		<div class="card w-96 bg-base-200 shadow-xl mt-4">
			<div class="card-body">
				<h3 class="card-title">
					Final Scoreboard
					<div class="badge {$isOnline ? 'badge-success' : 'badge-warning'}">
						{$isOnline ? 'Online' : 'Offline'}
					</div>
				</h3>
				<div class="overflow-x-auto">
					<table class="table table-sm">
						<thead>
							<tr>
								<th>Rank</th>
								<th>Username</th>
								<th>Score</th>
							</tr>
						</thead>
						<tbody>
							{#each $mergedScoreboard.slice(0, 10) as entry, i}
								<tr class:bg-primary={entry.username === $username}>
									<td>{i + 1}</td>
									<td>{entry.username}</td>
									<td>{entry.score}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	{/if}
</main>
