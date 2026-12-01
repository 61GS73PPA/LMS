import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const competition = JSON.parse(await readFile(new URL("../data/competition.json", import.meta.url)));
const fpl = JSON.parse(await readFile(new URL("../data/fpl.json", import.meta.url)));

assert.equal(competition.players.length, 20, "Expected all 20 competition players");
assert.equal(new Set(competition.players.map((player) => player.name)).size, competition.players.length, "Player names must be unique");
assert.equal(competition.competitionName, "Kony365", "Expected the Kony365 competition name");
assert.equal(competition.round, 13, "Expected Gameweek 13 to be active");
assert.equal(competition.deadlines["5"], "2026-09-18T16:30:00Z", "Expected the Gameweek 5 pick deadline");
assert.equal(competition.deadlines["6"], "2026-10-09T17:30:00Z", "Expected the Gameweek 6 pick deadline");
assert.equal(competition.deadlines["7"], "2026-10-17T10:30:00Z", "Expected the Gameweek 7 pick deadline");
assert.equal(competition.deadlines["8"], "2026-10-23T18:00:00Z", "Expected the Gameweek 8 pick deadline");
assert.equal(competition.deadlines["12"], "2026-11-27T19:00:00Z", "Expected the Gameweek 12 pick deadline");
assert.equal(competition.deadlines["13"], "2026-12-01T19:00:00Z", "Expected the Gameweek 13 pick deadline");
assert.ok(competition.firstGame, "Expected the archived first game");
assert.equal(competition.firstGame.round, 4, "Expected the first game to have run through Gameweek 4");
assert.equal(competition.firstGame.players.length, 20, "Expected all 20 first-game players");
assert.ok(competition.secondGame, "Expected the archived second game");
assert.equal(competition.secondGame.round, 8, "Expected the second game to have run through Gameweek 8");
assert.equal(competition.secondGame.players.length, 20, "Expected all 20 second-game players");
assert.ok(fpl.bootstrap.events.length >= 38, "Expected a full set of gameweeks");
assert.equal(fpl.bootstrap.teams.length, 20, "Expected 20 Premier League teams");
assert.ok(Array.isArray(fpl.bootstrap.elements), "Expected Premier League player availability data");
assert.ok(fpl.bootstrap.elements.length > 0, "Expected Premier League players");
assert.ok(fpl.fixtures.length > 0, "Expected fixture data");
assert.equal(competition.players.filter((player) => player.status === "alive").length, 12, "Expected 12 Gameweek 13 survivors");
assert.deepEqual(
  competition.players.filter((player) => player.status === "out").map((player) => player.name).sort(),
  ["Chris Gill", "Hub", "Kenny Dufter", "Kony", "Leicester", "Matt Coleslaw", "Tom Davies", "Tom Mahon"],
  "Expected the eight eliminations in Gameweek 12",
);
const expectedGameweek12Results = new Map([
  ["Kony", { teamId: 7, result: "loss" }],
  ["Hayter", { teamId: 19, result: "win" }],
  ["Bryan", { teamId: 4, result: "win" }],
  ["Rhod", { teamId: 17, result: "win" }],
  ["Chris Pyke", { teamId: 17, result: "win" }],
  ["Chris Gill", { teamId: 10, result: "loss" }],
  ["Hub", { teamId: 20, result: "loss" }],
  ["Leicester", { teamId: 15, result: "loss" }],
  ["Kenny Dufter", { teamId: 12, result: "loss" }],
  ["PIG", { teamId: 4, result: "win" }],
  ["Alf Van Bronckhorst", { teamId: 11, result: "win" }],
  ["Wikles", { teamId: 3, result: "win" }],
  ["Brushel", { teamId: 11, result: "win" }],
  ["Beanie", { teamId: 13, result: "win" }],
  ["Jordan Padel", { teamId: 19, result: "win" }],
  ["Matt Coleslaw", { teamId: 10, result: "loss" }],
  ["Mezzy T", { teamId: 17, result: "win" }],
  ["Tom Davies", { teamId: 5, result: "loss" }],
  ["Tom Mahon", { teamId: 9, result: "loss" }],
  ["Cam", { teamId: 19, result: "win" }],
]);
for (const player of competition.players) {
  const gameweek12Picks = player.picks.filter((pick) => pick.gameweek === 12);
  assert.equal(gameweek12Picks.length, 1, `Expected one Gameweek 12 pick for ${player.name}`);
  assert.equal(gameweek12Picks[0].teamId, expectedGameweek12Results.get(player.name).teamId, `Expected ${player.name}'s recorded Gameweek 12 team`);
  assert.equal(gameweek12Picks[0].result, expectedGameweek12Results.get(player.name).result, `Expected ${player.name}'s recorded Gameweek 12 result`);
}
const expectedGameweek13Picks = new Map([
  ["Bryan", { teamId: 14, viaWheel: false }],
  ["PIG", { teamId: 14, viaWheel: false }],
  ["Wikles", { teamId: 14, viaWheel: false }],
  ["Rhod", { teamId: 14, viaWheel: false }],
  ["Jordan Padel", { teamId: 14, viaWheel: false }],
  ["Alf Van Bronckhorst", { teamId: 19, viaWheel: false }],
  ["Chris Pyke", { teamId: 3, viaWheel: false }],
  ["Brushel", { teamId: 1, viaWheel: false }],
  ["Beanie", { teamId: 15, viaWheel: true }],
  ["Mezzy T", { teamId: 12, viaWheel: true }],
  ["Hayter", { teamId: 7, viaWheel: true }],
  ["Cam", { teamId: 8, viaWheel: true }],
]);
for (const player of competition.players) {
  const gameweek13Picks = player.picks.filter((pick) => pick.gameweek === 13);
  if (expectedGameweek13Picks.has(player.name)) {
    assert.equal(gameweek13Picks.length, 1, `Expected one Gameweek 13 pick for ${player.name}`);
    assert.equal(gameweek13Picks[0].teamId, expectedGameweek13Picks.get(player.name).teamId, `Expected ${player.name}'s recorded Gameweek 13 team`);
    assert.equal(gameweek13Picks[0].result, "pending", `Expected ${player.name}'s Gameweek 13 pick to be pending`);
    assert.equal(gameweek13Picks[0].viaWheel ?? false, expectedGameweek13Picks.get(player.name).viaWheel, `Expected ${player.name}'s Gameweek 13 wheel marker`);
  } else {
    assert.equal(gameweek13Picks.length, 0, `Expected no Gameweek 13 pick for ${player.name}`);
  }
}
assert.deepEqual(
  competition.secondGame.players.filter((player) => player.status === "alive").map((player) => player.name).sort(),
  ["Beanie", "Bryan", "Hub", "Mezzy T", "Rhod"],
  "Expected the five second-game survivors",
);
const expectedSecondGameweek8Picks = new Map([
  ["Beanie", { teamId: 6, viaWheel: false }],
  ["Rhod", { teamId: 6, viaWheel: false }],
  ["Bryan", { teamId: 6, viaWheel: false }],
  ["Hub", { teamId: 12, viaWheel: false }],
  ["Mezzy T", { teamId: 12, viaWheel: true }],
]);
for (const player of competition.secondGame.players) {
  const gameweek8Picks = player.picks.filter((pick) => pick.gameweek === 8);
  if (expectedSecondGameweek8Picks.has(player.name)) {
    assert.equal(gameweek8Picks.length, 1, `Expected one Gameweek 8 pick for ${player.name}`);
    assert.equal(gameweek8Picks[0].teamId, expectedSecondGameweek8Picks.get(player.name).teamId, `Expected ${player.name}'s archived Gameweek 8 team`);
    assert.equal(gameweek8Picks[0].result, "pending", `Expected ${player.name}'s archived Gameweek 8 pick to stay pending`);
    assert.equal(gameweek8Picks[0].viaWheel ?? false, expectedSecondGameweek8Picks.get(player.name).viaWheel, `Expected ${player.name}'s archived Gameweek 8 wheel marker`);
  } else {
    assert.equal(gameweek8Picks.length, 0, `Expected no archived Gameweek 8 pick for ${player.name}`);
  }
}
assert.deepEqual(
  competition.firstGame.players.filter((player) => player.status === "out").map((player) => player.name).sort(),
  ["Brushel", "Cam", "Hub", "Jordan Padel", "Kony", "Leicester", "Matt Coleslaw", "Mezzy T", "Rhod", "Tom Davies", "Tom Mahon"],
  "Expected the eleven first-game eliminations",
);
assert.equal(
  competition.firstGame.players.find((player) => player.name === "Leicester").picks.find((pick) => pick.gameweek === 3).result,
  "loss",
  "Leicester picked Coventry in Gameweek 3 and is eliminated",
);
assert.equal(
  competition.firstGame.players.find((player) => player.name === "Matt Coleslaw").picks.find((pick) => pick.gameweek === 3).result,
  "loss",
  "Matt Coleslaw picked Hull in Gameweek 3 and is eliminated",
);

for (const player of competition.players) {
  assert.ok(["alive", "out"].includes(player.status), `${player.name} has an invalid status`);
  assert.equal(typeof player.icon, "string", `${player.name} must have an emoji icon`);
  assert.ok(player.icon.trim().length > 0, `${player.name} icon must not be empty`);
  assert.ok(player.charity === null || typeof player.charity === "object", `${player.name} charity must be an object or null`);
  if (player.charity) {
    assert.equal(typeof player.charity.name, "string", `${player.name} charity must have a name`);
    assert.equal(typeof player.charity.url, "string", `${player.name} charity must have a URL`);
    assert.ok(player.charity.name.trim().length > 0, `${player.name} charity name must not be empty`);
    assert.match(player.charity.url, /^https:\/\//, `${player.name} charity URL must use HTTPS`);
  }
  assert.ok(Array.isArray(player.picks), `${player.name} picks must be an array`);
  const gameweeks = player.picks.map((pick) => pick.gameweek);
  assert.equal(new Set(gameweeks).size, gameweeks.length, `${player.name} has duplicate gameweek picks`);
  for (const pick of player.picks) {
    assert.ok(["pending", "win", "loss", "no-pick"].includes(pick.result), `${player.name} has an invalid pick result`);
    assert.ok(fpl.bootstrap.teams.some((team) => team.id === pick.teamId), `${player.name} has an invalid team ID`);
    assert.ok(pick.viaWheel === undefined || typeof pick.viaWheel === "boolean", `${player.name} has an invalid wheel marker`);
  }
}

for (const game of [competition.firstGame, competition.secondGame]) {
  for (const player of game.players) {
    assert.ok(["alive", "out"].includes(player.status), `Archived ${player.name} has an invalid status`);
    assert.ok(Array.isArray(player.picks), `Archived ${player.name} picks must be an array`);
    const gameweeks = player.picks.map((pick) => pick.gameweek);
    assert.equal(new Set(gameweeks).size, gameweeks.length, `Archived ${player.name} has duplicate gameweek picks`);
    for (const pick of player.picks) {
      assert.ok(["pending", "win", "loss", "no-pick"].includes(pick.result), `Archived ${player.name} has an invalid pick result`);
      assert.ok(fpl.bootstrap.teams.some((team) => team.id === pick.teamId), `Archived ${player.name} has an invalid team ID`);
    }
  }
}

console.log("Competition and FPL data are valid.");
