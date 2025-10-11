
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>
		};
		Pathname(): "/";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/.DS_Store" | "/icon-192.png" | "/assets/.DS_Store" | "/assets/games/.DS_Store" | "/assets/games/resident_evil_4/7.mp3" | "/assets/games/resident_evil_4/6.mp3" | "/assets/games/resident_evil_4/4.mp3" | "/assets/games/resident_evil_4/5.mp3" | "/assets/games/resident_evil_4/.DS_Store" | "/assets/games/resident_evil_4/1.mp3" | "/assets/games/resident_evil_4/2.mp3" | "/assets/games/resident_evil_4/3.mp3" | "/assets/games/resident_evil_4/image.jpg" | "/assets/games/resident_evil_3/1.mp3" | "/assets/games/resident_evil_3/1.jpg" | "/assets/games/.gitkeep" | "/assets/games/call_of_duty_black_ops/image.webp" | "/assets/games/call_of_duty_black_ops/4.mp3" | "/assets/games/call_of_duty_black_ops/5.mp3" | "/assets/games/call_of_duty_black_ops/1.mp3" | "/assets/games/call_of_duty_black_ops/2.mp3" | "/assets/games/call_of_duty_black_ops/3.mp3" | "/assets/games/left_4_dead/.DS_Store" | "/assets/games/left_4_dead/1.mp3" | "/assets/games/left_4_dead/2.mp3" | "/assets/games/left_4_dead/image.jpg" | "/assets/games/plants_vs_zombies/image.webp" | "/assets/games/plants_vs_zombies/.DS_Store" | "/assets/games/plants_vs_zombies/1.mp3" | "/assets/games/plants_vs_zombies/2.mp3" | "/assets/games/minecraft/.DS_Store" | "/assets/games/minecraft/1.mp3" | "/assets/games/minecraft/2.mp3" | "/assets/games/minecraft/3.mp3" | "/assets/games/minecraft/2.png" | "/assets/games/minecraft/1.png" | "/assets/games/minecraft/3.jpeg" | "/assets/games/the_last_of_us/.DS_Store" | "/assets/games/the_last_of_us/1.mp3" | "/assets/games/the_last_of_us/1.jpg" | "/icon-512.png" | string & {};
	}
}