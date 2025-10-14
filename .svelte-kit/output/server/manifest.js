export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "zombie-guessr/_app",
	assets: new Set([".DS_Store","icon-192.png","assets/.DS_Store","assets/games/.DS_Store","assets/games/resident_evil_4/7.mp3","assets/games/resident_evil_4/6.mp3","assets/games/resident_evil_4/4.mp3","assets/games/resident_evil_4/5.mp3","assets/games/resident_evil_4/.DS_Store","assets/games/resident_evil_4/1.mp3","assets/games/resident_evil_4/2.mp3","assets/games/resident_evil_4/3.mp3","assets/games/resident_evil_4/image.jpg","assets/games/resident_evil_3/1.mp3","assets/games/resident_evil_3/1.jpg","assets/games/.gitkeep","assets/games/call_of_duty_black_ops/image.webp","assets/games/call_of_duty_black_ops/4.mp3","assets/games/call_of_duty_black_ops/5.mp3","assets/games/call_of_duty_black_ops/1.mp3","assets/games/call_of_duty_black_ops/2.mp3","assets/games/call_of_duty_black_ops/3.mp3","assets/games/left_4_dead/.DS_Store","assets/games/left_4_dead/1.mp3","assets/games/left_4_dead/2.mp3","assets/games/left_4_dead/image.jpg","assets/games/plants_vs_zombies/image.webp","assets/games/plants_vs_zombies/.DS_Store","assets/games/plants_vs_zombies/1.mp3","assets/games/plants_vs_zombies/2.mp3","assets/games/minecraft/.DS_Store","assets/games/minecraft/1.mp3","assets/games/minecraft/2.mp3","assets/games/minecraft/3.mp3","assets/games/minecraft/2.png","assets/games/minecraft/1.png","assets/games/minecraft/3.jpeg","assets/games/the_last_of_us/.DS_Store","assets/games/the_last_of_us/1.mp3","assets/games/the_last_of_us/1.jpg","icon-512.png"]),
	mimeTypes: {".png":"image/png",".mp3":"audio/mpeg",".jpg":"image/jpeg",".webp":"image/webp",".jpeg":"image/jpeg"},
	_: {
		client: {start:"_app/immutable/entry/start.CBFsW_xR.js",app:"_app/immutable/entry/app.B3Qki3bG.js",imports:["_app/immutable/entry/start.CBFsW_xR.js","_app/immutable/chunks/DhwcEMb9.js","_app/immutable/chunks/qae27aW2.js","_app/immutable/chunks/88bH-r92.js","_app/immutable/entry/app.B3Qki3bG.js","_app/immutable/chunks/qae27aW2.js","_app/immutable/chunks/IHki7fMi.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
