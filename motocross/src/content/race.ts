export interface Controls { throttle: boolean; boost: boolean; up: boolean; down: boolean; left: boolean; right: boolean }
export interface Rider { x: number; lane: number; speed: number; height: number; velocityY: number; pitch: number; heat: number; crash: number; overheated: boolean }
export interface Race { rider: Rider; opponents: Rider[]; elapsed: number; finished: boolean; place: number; laneUpHeld: boolean; laneDownHeld: boolean }
export interface Obstacle { x: number; kind: "ramp" | "mud" | "cool"; length: number }

export const FINISH = 3000;
export const COURSE: Obstacle[] = [
  { x: 240, kind: "ramp", length: 60 }, { x: 490, kind: "mud", length: 75 },
  { x: 720, kind: "ramp", length: 80 }, { x: 1000, kind: "cool", length: 48 },
  { x: 1230, kind: "ramp", length: 90 }, { x: 1510, kind: "mud", length: 70 },
  { x: 1770, kind: "ramp", length: 70 }, { x: 2030, kind: "cool", length: 48 },
  { x: 2270, kind: "ramp", length: 90 }, { x: 2610, kind: "mud", length: 75 },
  { x: 2820, kind: "ramp", length: 60 },
];
const rider = (lane: number, x = 0): Rider => ({ x, lane, speed: 0, height: 0, velocityY: 0, pitch: 0, heat: 0, crash: 0, overheated: false });
export function newRace(): Race { return { rider: rider(1), opponents: [rider(0, 20), rider(2, 35), rider(3, 12)], elapsed: 0, finished: false, place: 4, laneUpHeld: false, laneDownHeld: false }; }
export function stepRace(race: Race, keys: Controls, dt: number): void {
  if (race.finished) return;
  dt = Math.min(Math.max(dt, 0), 0.05);
  race.elapsed += dt;
  const p = race.rider;
  const laneUpPressed = keys.up && !race.laneUpHeld;
  const laneDownPressed = keys.down && !race.laneDownHeld;
  race.laneUpHeld = keys.up;
  race.laneDownHeld = keys.down;
  if (p.crash > 0) { p.crash = Math.max(0, p.crash - dt); p.speed = Math.max(0, p.speed - 100 * dt); }
  else {
    const onGround = p.height <= 0;
    p.lane = Math.max(0, Math.min(3, p.lane + Number(laneDownPressed) - Number(laneUpPressed)));
    if (onGround) p.pitch = 0;
    else p.pitch = Math.max(-1, Math.min(1, p.pitch + ((keys.right ? 1 : 0) - (keys.left ? 1 : 0)) * dt * 2));
    const boost = keys.boost && !p.overheated;
    p.heat = Math.max(0, Math.min(100, p.heat + (boost ? 25 : -12) * dt));
    if (p.heat >= 100) p.overheated = true;
    if (p.heat <= 20) p.overheated = false;
    const obstacle = COURSE.find(o => p.x >= o.x && p.x < o.x + o.length);
    const target = (p.overheated ? 35 : boost ? 180 : keys.throttle ? 125 : 0) * (obstacle?.kind === "mud" && onGround ? 0.55 : 1);
    p.speed += Math.max(-90 * dt, Math.min(75 * dt, target - p.speed));
    if (obstacle?.kind === "cool" && onGround) p.heat = Math.max(0, p.heat - 30 * dt);
    const previousX = p.x;
    p.x += p.speed * dt;
    const ramp = COURSE.find(o => o.kind === "ramp" && previousX < o.x + o.length && p.x >= o.x + o.length);
    if (ramp && onGround && p.speed > 65) p.velocityY = 55 + p.speed * 0.3;
    p.height += p.velocityY * dt;
    p.velocityY -= 125 * dt;
    if (p.height <= 0) {
      if (p.velocityY < -55 && Math.abs(p.pitch) > 0.55) { p.crash = 1.4; p.speed *= 0.3; }
      p.height = 0; p.velocityY = 0; p.pitch = 0;
    }
  }
  race.opponents.forEach((opponent, index) => {
    opponent.speed = 103 + index * 6 + 8 * Math.sin(race.elapsed * 0.5 + index);
    const previous = opponent.x;
    opponent.x += opponent.speed * dt;
    if (opponent.height === 0 && COURSE.some(o => o.kind === "ramp" && previous < o.x + o.length && opponent.x >= o.x + o.length)) opponent.velocityY = 80;
    opponent.height = Math.max(0, opponent.height + opponent.velocityY * dt);
    if (opponent.height > 0) opponent.velocityY -= 125 * dt;
    else opponent.velocityY = 0;
    if (p.crash === 0 && p.height < 10 && opponent.height < 10 && Math.abs(p.x - opponent.x) < 14 && Math.abs(p.lane - opponent.lane) < 0.4) {
      p.crash = 1.2; p.speed *= 0.4;
    }
  });
  race.place = 1 + race.opponents.filter(opponent => opponent.x > p.x).length;
  if (p.x >= FINISH) race.finished = true;
}
