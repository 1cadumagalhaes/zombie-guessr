import { readdirSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const gamesDir = 'static/assets/games';
const outputFile = 'src/lib/games.json';

function generateGamesJson() {
	if (!existsSync(gamesDir)) {
		console.log('Games directory does not exist. Creating empty games.json');
		writeFileSync(outputFile, JSON.stringify([], null, 2));
		return;
	}

	const games = [];
	const folders = readdirSync(gamesDir, { withFileTypes: true })
		.filter(dirent => dirent.isDirectory())
		.map(dirent => dirent.name);

	for (const folder of folders) {
		const gamePath = join(gamesDir, folder);
		const files = readdirSync(gamePath);
		
		// Find all numbered sound and image files
		const soundFiles = files.filter(file => /^\d+\.(mp3|wav|ogg)$/.test(file));
		const imageFiles = files.filter(file => /^\d+\.(jpg|png|jpeg|webp)$/.test(file));
		
		// Also check for fallback image
		const fallbackImage = files.find(file => /^image\.(jpg|png|jpeg|webp)$/.test(file));
		
		soundFiles.forEach(soundFile => {
			const number = soundFile.match(/^(\d+)\./)[1];
			
			// Try to find matching numbered image, fallback to generic image
			let imageFile = imageFiles.find(img => img.startsWith(number + '.'));
			if (!imageFile && fallbackImage) {
				imageFile = fallbackImage;
			}
			
			games.push({
				name: folder,
				sound: `/assets/games/${folder}/${soundFile}`,
				image: imageFile ? `/assets/games/${folder}/${imageFile}` : null
			});
		});
	}

	writeFileSync(outputFile, JSON.stringify(games, null, 2));
	console.log(`Generated games.json with ${games.length} game entries`);
}

generateGamesJson();
