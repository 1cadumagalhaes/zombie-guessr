import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const API_URL = 'https://script.google.com/macros/s/AKfycbzm7_7UmBRz0vRgm4aYh0vbiVOor_wC7hzw8xHzWqpR55xVdYAcU_jmSmo86KuMUYqf/exec';

export const username = writable('');
export const score = writable(0);
export const gameState = writable('username');
export const currentRound = writable(1);
export const lives = writable(1);
export const listensLeft = writable(3);
export const mergedScoreboard = writable([]);
export const isOnline = writable(false);
export const gameLog = writable([]);

export function getScoreboard() {
	if (!browser) return [];
	const stored = localStorage.getItem('zombie-scoreboard');
	return stored ? JSON.parse(stored) : [];
}

export async function checkOnlineStatus() {
	if (!browser) return false;
	try {
		const response = await fetch(API_URL);
		isOnline.set(true);
		return true;
	} catch {
		isOnline.set(false);
		return false;
	}
}

export function mergeScoreboards(local, online) {
	const merged = new Map();
	
	// Add local scores
	local.forEach(entry => {
		merged.set(entry.username, entry.score);
	});
	
	// Merge online scores (keep highest score, ensure score is number)
	online.forEach(entry => {
		let score = entry.points || entry.score; // Backend returns 'points'
		if (score === undefined || score === null || score === '') {
			score = 0;
		} else if (typeof score === 'string') {
			score = parseInt(score) || 0;
		}
		
		const existing = merged.get(entry.username);
		if (!existing || score > existing) {
			merged.set(entry.username, score);
		}
	});
	
	// Convert back to array and sort
	return Array.from(merged.entries())
		.map(([username, score]) => ({ username, score }))
		.sort((a, b) => b.score - a.score);
}

export async function saveScore(name, points, log = []) {
	if (!browser) return;
	
	// Save locally
	const scoreboard = getScoreboard();
	const existing = scoreboard.find(s => s.username === name);
	
	if (existing) {
		if (points > existing.score) {
			existing.score = points;
			existing.log = log;
		}
	} else {
		scoreboard.push({ username: name, score: points, log });
	}
	
	scoreboard.sort((a, b) => b.score - a.score);
	localStorage.setItem('zombie-scoreboard', JSON.stringify(scoreboard));
	
	// Save to backend (which will trigger sync)
	await saveScoreOnline(name, points, log);
}

export async function syncScoreboards() {
	const online = await checkOnlineStatus();
	if (!online) {
		mergedScoreboard.set(getScoreboard());
		return;
	}
	
	try {
		// Get online scoreboard
		const response = await fetch(API_URL, { redirect: 'follow' });
		const onlineScores = response.ok ? await response.json() : [];
		
		// Get local scoreboard
		const localScores = getScoreboard();
		
		// Merge them
		const merged = mergeScoreboards(localScores, onlineScores);
		mergedScoreboard.set(merged);
		
		// Sync any local scores that are higher than online or missing
		let syncedAny = false;
		for (const localEntry of localScores) {
			const onlineEntry = onlineScores.find(o => o.username === localEntry.username);
			const onlineScore = onlineEntry ? (onlineEntry.points || onlineEntry.score || 0) : 0;
			
			if (!onlineEntry || localEntry.score > onlineScore) {
				console.log(`Syncing ${localEntry.username}: ${localEntry.score} (online: ${onlineScore})`);
				await saveScoreOnline(localEntry.username, localEntry.score, localEntry.log || []);
				syncedAny = true;
			}
		}
		
		// If we synced any scores, fetch the updated scoreboard
		if (syncedAny) {
			const updatedResponse = await fetch(API_URL, { redirect: 'follow' });
			const updatedOnlineScores = updatedResponse.ok ? await updatedResponse.json() : [];
			const finalMerged = mergeScoreboards(localScores, updatedOnlineScores);
			mergedScoreboard.set(finalMerged);
		}
		
	} catch (error) {
		console.log('Sync failed:', error);
		mergedScoreboard.set(getScoreboard());
	}
}

export async function saveScoreOnline(name, points, log = []) {
	try {
		const response = await fetch(API_URL, {
			method: 'POST',
			mode: 'no-cors',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ username: name, score: points, log: JSON.stringify(log) }),
			redirect: 'follow'
		});
		
		console.log(`Score sent online: ${name} - ${points}`);
	} catch (error) {
		console.log('Failed to save score online:', error);
	}
}

export function getUserRank(name, scoreboard) {
	return scoreboard.findIndex(s => s.username === name) + 1;
}
