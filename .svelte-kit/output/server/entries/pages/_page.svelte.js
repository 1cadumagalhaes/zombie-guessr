import { c as create_ssr_component, a as subscribe, b as add_attribute, e as escape, d as each, f as add_classes } from "../../chunks/ssr.js";
import { w as writable } from "../../chunks/index.js";
const API_URL = "https://script.google.com/macros/s/AKfycbzm7_7UmBRz0vRgm4aYh0vbiVOor_wC7hzw8xHzWqpR55xVdYAcU_jmSmo86KuMUYqf/exec";
const username = writable("");
const score = writable(0);
const gameState = writable("username");
const currentRound = writable(1);
const lives = writable(1);
const listensLeft = writable(3);
const mergedScoreboard = writable([]);
const isOnline = writable(false);
const gameLog = writable([]);
function getScoreboard() {
  return [];
}
async function checkOnlineStatus() {
  return false;
}
function mergeScoreboards(local, online) {
  const merged = /* @__PURE__ */ new Map();
  local.forEach((entry) => {
    merged.set(entry.username, entry.score);
  });
  online.forEach((entry) => {
    let score2 = entry.points || entry.score;
    if (score2 === void 0 || score2 === null || score2 === "") {
      score2 = 0;
    } else if (typeof score2 === "string") {
      score2 = parseInt(score2) || 0;
    }
    const existing = merged.get(entry.username);
    if (!existing || score2 > existing) {
      merged.set(entry.username, score2);
    }
  });
  return Array.from(merged.entries()).map(([username2, score2]) => ({ username: username2, score: score2 })).sort((a, b) => b.score - a.score);
}
async function syncScoreboards() {
  const online = await checkOnlineStatus();
  if (!online) {
    mergedScoreboard.set(getScoreboard());
    return;
  }
  try {
    const response = await fetch(API_URL, { redirect: "follow" });
    const onlineScores = response.ok ? await response.json() : [];
    const localScores = getScoreboard();
    const merged = mergeScoreboards(localScores, onlineScores);
    mergedScoreboard.set(merged);
    let syncedAny = false;
    for (const localEntry of localScores) {
      const onlineEntry = onlineScores.find((o) => o.username === localEntry.username);
      const onlineScore = onlineEntry ? onlineEntry.points || onlineEntry.score || 0 : 0;
      if (!onlineEntry || localEntry.score > onlineScore) {
        console.log(`Syncing ${localEntry.username}: ${localEntry.score} (online: ${onlineScore})`);
        await saveScoreOnline(localEntry.username, localEntry.score, localEntry.log || []);
        syncedAny = true;
      }
    }
    if (syncedAny) {
      const updatedResponse = await fetch(API_URL, { redirect: "follow" });
      const updatedOnlineScores = updatedResponse.ok ? await updatedResponse.json() : [];
      const finalMerged = mergeScoreboards(localScores, updatedOnlineScores);
      mergedScoreboard.set(finalMerged);
    }
  } catch (error) {
    console.log("Sync failed:", error);
    mergedScoreboard.set(getScoreboard());
  }
}
async function saveScoreOnline(name, points, log = []) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username: name, score: points, log: JSON.stringify(log) }),
      redirect: "follow"
    });
    console.log(`Score sent online: ${name} - ${points}`);
  } catch (error) {
    console.log("Failed to save score online:", error);
  }
}
function getUserRank(name, scoreboard) {
  return scoreboard.findIndex((s) => s.username === name) + 1;
}
const games = [
  {
    name: "resident_evil_4",
    sound: "/assets/games/resident_evil_4/7.mp3",
    image: "/assets/games/resident_evil_4/image.jpg"
  },
  {
    name: "resident_evil_4",
    sound: "/assets/games/resident_evil_4/6.mp3",
    image: "/assets/games/resident_evil_4/image.jpg"
  },
  {
    name: "resident_evil_4",
    sound: "/assets/games/resident_evil_4/4.mp3",
    image: "/assets/games/resident_evil_4/image.jpg"
  },
  {
    name: "resident_evil_4",
    sound: "/assets/games/resident_evil_4/5.mp3",
    image: "/assets/games/resident_evil_4/image.jpg"
  },
  {
    name: "resident_evil_4",
    sound: "/assets/games/resident_evil_4/1.mp3",
    image: "/assets/games/resident_evil_4/image.jpg"
  },
  {
    name: "resident_evil_4",
    sound: "/assets/games/resident_evil_4/2.mp3",
    image: "/assets/games/resident_evil_4/image.jpg"
  },
  {
    name: "resident_evil_4",
    sound: "/assets/games/resident_evil_4/3.mp3",
    image: "/assets/games/resident_evil_4/image.jpg"
  },
  {
    name: "resident_evil_3",
    sound: "/assets/games/resident_evil_3/1.mp3",
    image: "/assets/games/resident_evil_3/1.jpg"
  },
  {
    name: "call_of_duty_black_ops",
    sound: "/assets/games/call_of_duty_black_ops/4.mp3",
    image: "/assets/games/call_of_duty_black_ops/image.webp"
  },
  {
    name: "call_of_duty_black_ops",
    sound: "/assets/games/call_of_duty_black_ops/5.mp3",
    image: "/assets/games/call_of_duty_black_ops/image.webp"
  },
  {
    name: "call_of_duty_black_ops",
    sound: "/assets/games/call_of_duty_black_ops/1.mp3",
    image: "/assets/games/call_of_duty_black_ops/image.webp"
  },
  {
    name: "call_of_duty_black_ops",
    sound: "/assets/games/call_of_duty_black_ops/2.mp3",
    image: "/assets/games/call_of_duty_black_ops/image.webp"
  },
  {
    name: "call_of_duty_black_ops",
    sound: "/assets/games/call_of_duty_black_ops/3.mp3",
    image: "/assets/games/call_of_duty_black_ops/image.webp"
  },
  {
    name: "left_4_dead",
    sound: "/assets/games/left_4_dead/1.mp3",
    image: "/assets/games/left_4_dead/image.jpg"
  },
  {
    name: "left_4_dead",
    sound: "/assets/games/left_4_dead/2.mp3",
    image: "/assets/games/left_4_dead/image.jpg"
  },
  {
    name: "plants_vs_zombies",
    sound: "/assets/games/plants_vs_zombies/1.mp3",
    image: "/assets/games/plants_vs_zombies/image.webp"
  },
  {
    name: "plants_vs_zombies",
    sound: "/assets/games/plants_vs_zombies/2.mp3",
    image: "/assets/games/plants_vs_zombies/image.webp"
  },
  {
    name: "minecraft",
    sound: "/assets/games/minecraft/1.mp3",
    image: "/assets/games/minecraft/1.png"
  },
  {
    name: "minecraft",
    sound: "/assets/games/minecraft/2.mp3",
    image: "/assets/games/minecraft/2.png"
  },
  {
    name: "minecraft",
    sound: "/assets/games/minecraft/3.mp3",
    image: "/assets/games/minecraft/3.jpeg"
  },
  {
    name: "the_last_of_us",
    sound: "/assets/games/the_last_of_us/1.mp3",
    image: "/assets/games/the_last_of_us/1.jpg"
  }
];
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let userRank;
  let $lives, $$unsubscribe_lives;
  let $currentRound, $$unsubscribe_currentRound;
  let $score, $$unsubscribe_score;
  let $username, $$unsubscribe_username;
  let $gameState, $$unsubscribe_gameState;
  let $$unsubscribe_gameLog;
  let $listensLeft, $$unsubscribe_listensLeft;
  let $mergedScoreboard, $$unsubscribe_mergedScoreboard;
  let $isOnline, $$unsubscribe_isOnline;
  $$unsubscribe_lives = subscribe(lives, (value) => $lives = value);
  $$unsubscribe_currentRound = subscribe(currentRound, (value) => $currentRound = value);
  $$unsubscribe_score = subscribe(score, (value) => $score = value);
  $$unsubscribe_username = subscribe(username, (value) => $username = value);
  $$unsubscribe_gameState = subscribe(gameState, (value) => $gameState = value);
  $$unsubscribe_gameLog = subscribe(gameLog, (value) => value);
  $$unsubscribe_listensLeft = subscribe(listensLeft, (value) => $listensLeft = value);
  $$unsubscribe_mergedScoreboard = subscribe(mergedScoreboard, (value) => $mergedScoreboard = value);
  $$unsubscribe_isOnline = subscribe(isOnline, (value) => $isOnline = value);
  console.log("Games loaded:", games);
  userRank = $username ? getUserRank($username, $mergedScoreboard) : 0;
  {
    if ($gameState === "gameover") {
      syncScoreboards();
    }
  }
  $$unsubscribe_lives();
  $$unsubscribe_currentRound();
  $$unsubscribe_score();
  $$unsubscribe_username();
  $$unsubscribe_gameState();
  $$unsubscribe_gameLog();
  $$unsubscribe_listensLeft();
  $$unsubscribe_mergedScoreboard();
  $$unsubscribe_isOnline();
  return `<main class="min-h-screen p-4 flex flex-col items-center justify-center"><h1 class="text-4xl font-bold mb-8 text-center" data-svelte-h="svelte-nx2nv1">🧟 Zombie Guessr</h1> ${$gameState === "username" ? `<div class="card w-96 bg-base-200 shadow-xl"><div class="card-body"><h2 class="card-title" data-svelte-h="svelte-1dftv09">Enter Your Username</h2> <input type="text" placeholder="Username" class="input input-bordered w-full"${add_attribute("value", $username, 0)}> <div class="card-actions justify-end"><button class="btn btn-primary" ${!$username.trim() ? "disabled" : ""}>Start Game</button></div></div></div> ${$mergedScoreboard.length > 0 ? `<div class="card w-96 bg-base-200 shadow-xl mt-4"><div class="card-body"><h3 class="card-title">Scoreboard 
						<div class="${"badge " + escape($isOnline ? "badge-success" : "badge-warning", true)}">${escape($isOnline ? "Online" : "Offline")}</div></h3> <div class="overflow-x-auto"><table class="table table-sm"><thead data-svelte-h="svelte-196epxm"><tr><th>Rank</th> <th>Username</th> <th>Score</th></tr></thead> <tbody>${each($mergedScoreboard.slice(0, 10), (entry, i) => {
    return `<tr><td>${escape(i + 1)}</td> <td>${escape(entry.username)}</td> <td>${escape(entry.score)}</td> </tr>`;
  })}</tbody></table></div></div></div>` : ``}` : ``} ${$gameState === "playing" ? `<div class="card w-96 bg-base-200 shadow-xl"><div class="card-body text-center"><div class="stats stats-horizontal mb-4"><div class="stat"><div class="stat-title" data-svelte-h="svelte-10sj5mc">Round</div> <div class="stat-value text-2xl">${escape($currentRound)}</div></div> <div class="stat"><div class="stat-title" data-svelte-h="svelte-7gzw0e">Score</div> <div class="stat-value text-2xl">${escape($score)}</div></div> <div class="stat"><div class="stat-title" data-svelte-h="svelte-qklurl">Lives</div> <div class="stat-value text-2xl">${escape("❤️".repeat($lives))}</div></div></div> ${`<button class="btn btn-secondary mb-4" ${$listensLeft <= 0 ? "disabled" : ""}>Play Sound (${escape($listensLeft)} left)</button> ${`<div class="flex gap-2 justify-center"><button class="btn btn-primary" ${$listensLeft === 3 ? "disabled" : ""}>Guess${escape($listensLeft < 3 ? ` (${$listensLeft === 2 ? "10" : $listensLeft === 1 ? "5" : "1"} pts)` : "")}</button> <button class="btn btn-outline" ${$listensLeft === 3 ? "disabled" : ""}>See Options${escape($listensLeft < 3 ? ` (${$listensLeft === 2 ? "5" : $listensLeft === 1 ? "3" : "1"} pts)` : "")}</button></div>`} ${``} ${``}`}</div></div>` : ``} ${$gameState === "gameover" ? `<div class="card w-96 bg-base-200 shadow-xl"><div class="card-body text-center"><h2 class="card-title justify-center" data-svelte-h="svelte-h88svv">Game Over!</h2> <div class="stats stats-vertical mb-4"><div class="stat"><div class="stat-title" data-svelte-h="svelte-1ghc47a">Final Score</div> <div class="stat-value">${escape($score)}</div></div> <div class="stat"><div class="stat-title" data-svelte-h="svelte-vvgck5">Your Rank</div> <div class="stat-value">#${escape(userRank)}</div></div></div> <div class="card-actions justify-center"><button class="btn btn-primary" data-svelte-h="svelte-xm5hmy">Play Again</button></div></div></div> <div class="card w-96 bg-base-200 shadow-xl mt-4"><div class="card-body"><h3 class="card-title">Final Scoreboard
					<div class="${"badge " + escape($isOnline ? "badge-success" : "badge-warning", true)}">${escape($isOnline ? "Online" : "Offline")}</div></h3> <div class="overflow-x-auto"><table class="table table-sm"><thead data-svelte-h="svelte-1c3sc0i"><tr><th>Rank</th> <th>Username</th> <th>Score</th></tr></thead> <tbody>${each($mergedScoreboard.slice(0, 10), (entry, i) => {
    return `<tr${add_classes((entry.username === $username ? "bg-primary" : "").trim())}><td>${escape(i + 1)}</td> <td>${escape(entry.username)}</td> <td>${escape(entry.score)}</td> </tr>`;
  })}</tbody></table></div></div></div>` : ``}</main>`;
});
export {
  Page as default
};
