import { useEffect, useRef, useState } from "react";
import { createEngine, createGridSpriteAtlas, createSprite2DLayer, createSpriteRenderer, disposeEngine, disposeSpriteAtlas, disposeSpriteRenderer, loadTexture2D, registerSpriteRenderer, releaseTexture, startEngine } from "@babylonjs/lite";
import { BabylonLiteAIEntry, BabylonLiteMode } from "./babylon/pixel-grid-entry.ts";
import { pixelPerfectOptions } from "./babylon/config.ts";
import { getInitializationMessage } from "./babylon/initialization.ts";
import { useContentShell } from "../shared/content-shell-context.tsx";
import { COURSE, FINISH, newRace, stepRace } from "./race.ts";
import type { Controls } from "./race.ts";
import spritesUrl from "./babylon/images/racers.png?url";
import trackUrl from "./babylon/images/track.png?url";
import "./race.css";

const emptyControls = (): Controls => ({ throttle: false, boost: false, up: false, down: false, left: false, right: false });

export function Content() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const raceRef = useRef(newRace());
  const controlsRef = useRef(emptyControls());
  const pauseRef = useRef(false);
  const startedRef = useRef(false);
  const shell = useContentShell();
  const shellPaused = useRef(shell.paused);
  shellPaused.current = shell.paused;
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("Starting race…");
  const [info, setInfo] = useState({ time: 0, place: 4, heat: 0, progress: 0, finished: false, overheated: false });

  useEffect(() => {
    const bindings: Record<string, keyof Controls> = { z: "throttle", x: "boost", arrowup: "up", arrowdown: "down", arrowleft: "left", arrowright: "right" };
    const setKey = (event: KeyboardEvent, down: boolean) => { const key = bindings[event.key.toLowerCase()]; if (key) { event.preventDefault(); controlsRef.current[key] = down; } };
    const onDown = (event: KeyboardEvent) => { if (event.key.toLowerCase() === "p" && !event.repeat) setPaused(value => { pauseRef.current = !value; return !value; }); setKey(event, true); };
    const onUp = (event: KeyboardEvent) => setKey(event, false);
    const clear = () => { controlsRef.current = emptyControls(); };
    window.addEventListener("keydown", onDown); window.addEventListener("keyup", onUp); window.addEventListener("blur", clear);
    return () => { window.removeEventListener("keydown", onDown); window.removeEventListener("keyup", onUp); window.removeEventListener("blur", clear); clear(); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current; const host = hostRef.current;
    if (!canvas || !host) return;
    let cancelled = false; let ready = false; let animation = 0; let last = 0; let lastHud = 0;
    let engine: Awaited<ReturnType<typeof createEngine>> | null = null;
    let texture: Awaited<ReturnType<typeof loadTexture2D>> | null = null;
    let trackTexture: Awaited<ReturnType<typeof loadTexture2D>> | null = null;
    let atlas: ReturnType<typeof createGridSpriteAtlas> | null = null;
    let trackAtlas: ReturnType<typeof createGridSpriteAtlas> | null = null;
    let renderer: ReturnType<typeof createSpriteRenderer> | null = null;
    let observer: ResizeObserver | null = null;
    let resizeHandler: (() => void) | null = null;
    const dispose = () => { if (renderer) disposeSpriteRenderer(renderer); if (atlas) disposeSpriteAtlas(atlas); if (trackAtlas) disposeSpriteAtlas(trackAtlas); if (texture) releaseTexture(texture); if (trackTexture) releaseTexture(trackTexture); if (engine) disposeEngine(engine); renderer = null; atlas = null; trackAtlas = null; texture = null; trackTexture = null; engine = null; };
    const setup = async () => {
      try {
        if (!navigator.gpu) throw new Error("WebGPU is not available");
        BabylonLiteAIEntry.configure({ mode: BabylonLiteMode.PixelPerfect2D });
        engine = await createEngine(canvas, pixelPerfectOptions.engine);
        if (cancelled) { dispose(); return; }
        texture = await loadTexture2D(engine, spritesUrl, pixelPerfectOptions.texture);
        if (cancelled) { dispose(); return; }
        trackTexture = await loadTexture2D(engine, trackUrl, pixelPerfectOptions.texture);
        if (cancelled) { dispose(); return; }
        trackAtlas = createGridSpriteAtlas(trackTexture, { cellWidthPx: 320, cellHeightPx: 180, columns: 1, rows: 1, pivot: [0.5, 0.5] });
        const trackLayer = createSprite2DLayer(trackAtlas, { pivot: [0.5, 0.5] });
        BabylonLiteAIEntry.addSprite(trackLayer, { positionPx: [0, 0], sizePx: [320, 180], frame: 0 });
        atlas = createGridSpriteAtlas(texture, { cellWidthPx: 32, cellHeightPx: 32, columns: 6, rows: 1, pivot: [0.5, 0.5] });
        const layer = createSprite2DLayer(atlas, { pivot: [0.5, 0.5] });
        const player = BabylonLiteAIEntry.addSprite(layer, { positionPx: [-70, 20], sizePx: [32, 32], frame: 0 });
        const opponents = [1, 2, 3].map(frame => BabylonLiteAIEntry.addSprite(layer, { positionPx: [1000, 0], sizePx: [32, 32], frame }));
        const obstacles = COURSE.flatMap(obstacle => [0, 1, 2, 3].map(() => BabylonLiteAIEntry.addSprite(layer, { positionPx: [1000, 0], sizePx: [32, 32], frame: obstacle.kind === "ramp" ? 4 : 5 })));
        renderer = createSpriteRenderer(engine, { layers: [trackLayer, layer], clear: true, clearValue: { r: 0.45, g: 0.29, b: 0.18, a: 1 } });
        registerSpriteRenderer(renderer);
        const resize = () => {
          const dpr = window.devicePixelRatio || 1;
          canvas.width = Math.max(1, Math.floor(host.clientWidth * dpr)); canvas.height = Math.max(1, Math.floor(host.clientHeight * dpr));
          BabylonLiteAIEntry.updateView(layer, { zoom: Math.min(canvas.width / 320, canvas.height / 180) });
          BabylonLiteAIEntry.centerView(layer, 0, 0, canvas.width, canvas.height);
          BabylonLiteAIEntry.updateView(trackLayer, { zoom: Math.min(canvas.width / 320, canvas.height / 180) });
          BabylonLiteAIEntry.centerView(trackLayer, 0, 0, canvas.width, canvas.height);
        };
        resize(); observer = new ResizeObserver(resize); observer.observe(host); resizeHandler = resize; window.addEventListener("resize", resize);
        await startEngine(engine);
        if (cancelled) { window.removeEventListener("resize", resize); dispose(); return; }
        setMessage("");
        const frame = (now: number) => {
          if (cancelled) return;
          const dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now;
          const race = raceRef.current;
          if (startedRef.current && !pauseRef.current && !shellPaused.current) stepRace(race, controlsRef.current, dt);
          BabylonLiteAIEntry.update(player, { positionPx: [-70, 10 + race.rider.lane * 20 - race.rider.height], rotation: race.rider.pitch * 0.25 });
          race.opponents.forEach((rider, i) => { const visual = opponents[i]; if (visual) BabylonLiteAIEntry.move(visual, [-70 + rider.x - race.rider.x, 10 + rider.lane * 20 - rider.height]); });
          COURSE.forEach((obstacle, i) => { for (let lane = 0; lane < 4; lane++) { const visual = obstacles[i * 4 + lane]; if (visual) BabylonLiteAIEntry.move(visual, [-70 + obstacle.x - race.rider.x, 10 + lane * 20]); } });
          if (now - lastHud > 100) { lastHud = now; setInfo({ time: race.elapsed, place: race.place, heat: race.rider.heat, progress: Math.min(100, race.rider.x / FINISH * 100), finished: race.finished, overheated: race.rider.overheated }); }
          animation = requestAnimationFrame(frame);
        };
        animation = requestAnimationFrame(frame);
      } catch (error) { if (!cancelled) setMessage(getInitializationMessage(Boolean(navigator.gpu), error)); dispose(); }
      finally { ready = true; if (cancelled) dispose(); }
    };
    queueMicrotask(() => { if (!cancelled) void setup(); });
    return () => { cancelled = true; cancelAnimationFrame(animation); observer?.disconnect(); if (resizeHandler) window.removeEventListener("resize", resizeHandler); if (ready) dispose(); };
  }, []);

  const restart = () => { raceRef.current = newRace(); pauseRef.current = false; startedRef.current = true; setStarted(true); setPaused(false); setInfo({ time: 0, place: 4, heat: 0, progress: 0, finished: false, overheated: false }); };
  const togglePause = () => setPaused(value => { pauseRef.current = !value; return !value; });
  return <div ref={hostRef} className="race_scene" data-renderer="babylon-lite">
    <canvas ref={canvasRef} className="race_canvas" aria-hidden="true" />
    <div className="race_hud"><strong>DIRT DASH</strong><span>PLACE {info.place}/4</span><span>{info.time.toFixed(1)}s</span><span>TRACK {Math.round(info.progress)}%</span><div className={`heat_gauge${info.overheated ? " heat_gauge_hot" : info.heat >= 70 ? " heat_gauge_warm" : ""}`}><div className="heat_label"><span>HEAT</span><span>{info.overheated ? "HOT!" : `${Math.round(info.heat)}%`}</span></div><div className="heat_track" role="meter" aria-label="Engine heat" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(info.heat)} aria-valuetext={`${Math.round(info.heat)} percent${info.overheated ? ", overheated" : ""}`}><div className="heat_fill" style={{ width: `${info.heat}%` }} /></div></div><button type="button" onClick={togglePause}>{paused ? "Resume" : "Pause"}</button></div>
    <div className="race_help">Z throttle · X boost · ↑↓ lane · ←→ air tilt · P pause</div>
    <div className="race_controls">{([ ["up", "↑"], ["down", "↓"], ["left", "←"], ["right", "→"], ["throttle", "GAS"], ["boost", "BOOST"] ] as const).map(([key, label]) => <button key={key} type="button" onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); controlsRef.current[key] = true; }} onPointerUp={() => { controlsRef.current[key] = false; }} onPointerCancel={() => { controlsRef.current[key] = false; }} onLostPointerCapture={() => { controlsRef.current[key] = false; }}>{label}</button>)}</div>
    {!started && !message && <div className="race_finish"><strong>DIRT DASH</strong><span>Race one track against three riders.</span><button type="button" onClick={() => { startedRef.current = true; setStarted(true); }}>Start race</button></div>}
    {info.finished && <div className="race_finish"><strong>FINISH!</strong><span>Place {info.place} of 4 · {info.time.toFixed(1)} seconds</span><button type="button" onClick={restart}>Race again</button></div>}
    {message && <div className="race_finish" role="status">{message}</div>}
  </div>;
}
