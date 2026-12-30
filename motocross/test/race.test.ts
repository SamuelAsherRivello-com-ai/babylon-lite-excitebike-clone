import assert from "node:assert/strict";
import { test } from "node:test";
import { FINISH, newRace, stepRace } from "../src/content/race.ts";

const idle = { throttle: false, boost: false, up: false, down: false, left: false, right: false };
test("throttle accelerates, lane controls remain bounded, and pause is represented by not stepping", () => {
  const race = newRace();
  for (let i = 0; i < 100; i++) stepRace(race, { ...idle, throttle: true, up: true }, 0.05);
  assert.ok(race.rider.x > 100); assert.equal(race.rider.lane, 0); assert.equal(race.finished, false);
});
test("up and down move one bounded lane per press, including after release", () => {
  const race = newRace();
  stepRace(race, { ...idle, down: true }, 0.05);
  assert.equal(race.rider.lane, 2);
  for (let i = 0; i < 40; i++) stepRace(race, { ...idle, down: true }, 0.05);
  assert.equal(race.rider.lane, 2);
  stepRace(race, idle, 0.05);
  stepRace(race, { ...idle, down: true }, 0.05);
  assert.equal(race.rider.lane, 3);
  stepRace(race, idle, 0.05);
  stepRace(race, { ...idle, down: true }, 0.05);
  assert.equal(race.rider.lane, 3);
  stepRace(race, idle, 0.05);
  stepRace(race, { ...idle, up: true }, 0.05);
  assert.equal(race.rider.lane, 2);
});
test("left and right tilt only while airborne and landing levels the bike", () => {
  const race = newRace();
  for (let i = 0; i < 5; i++) stepRace(race, { ...idle, left: true }, 0.05);
  assert.equal(race.rider.pitch, 0);
  race.rider.height = 20; race.rider.velocityY = 0;
  stepRace(race, { ...idle, left: true }, 0.05);
  assert.ok(race.rider.pitch < 0);
  stepRace(race, { ...idle, right: true }, 0.05);
  assert.ok(Math.abs(race.rider.pitch) < 1e-9);
  race.rider.height = 0.1; race.rider.velocityY = -20; race.rider.pitch = 0.3;
  stepRace(race, idle, 0.05);
  assert.equal(race.rider.height, 0);
  assert.equal(race.rider.pitch, 0);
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
