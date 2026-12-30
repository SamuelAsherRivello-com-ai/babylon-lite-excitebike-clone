import assert from "node:assert/strict";
import { test } from "node:test";
import { FINISH, newRace, stepRace } from "../src/content/race.ts";

const idle = { throttle: false, boost: false, up: false, down: false, left: false, right: false };
test("throttle accelerates, lane controls remain bounded, and pause is represented by not stepping", () => {
  const race = newRace();
  for (let i = 0; i < 100; i++) stepRace(race, { ...idle, throttle: true, up: true }, 0.05);
  assert.ok(race.rider.x > 100); assert.equal(race.rider.lane, 0); assert.equal(race.finished, false);
});
test("boost overheats and cooling permits boost again", () => {
  const race = newRace();
  for (let i = 0; i < 81; i++) stepRace(race, { ...idle, boost: true }, 0.05);
  assert.equal(race.rider.overheated, true);
  for (let i = 0; i < 180; i++) stepRace(race, idle, 0.05);
  assert.equal(race.rider.overheated, false);
});
test("crossing the finish freezes the race and a new race resets it", () => {
  const race = newRace(); race.rider.x = FINISH - 1; race.rider.speed = 100;
  stepRace(race, { ...idle, throttle: true }, 0.05); assert.equal(race.finished, true);
  const elapsed = race.elapsed; stepRace(race, idle, 0.05); assert.equal(race.elapsed, elapsed);
  assert.equal(newRace().rider.x, 0);
});
test("throttle can carry a rider through mud without getting stuck", () => {
  const race = newRace(); race.rider.x = 500; race.rider.speed = 20;
  for (let i = 0; i < 80; i++) stepRace(race, { ...idle, throttle: true }, 0.05);
  assert.ok(race.rider.x > 565);
});
