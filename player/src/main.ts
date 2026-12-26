import { AioApp, AppStorage, DOMRenderer } from '@aio-ui/core';
import { ThemeRenderer } from '@aio-ui/theme';
import { DefaultTheme } from '@aio-ui/theme-default';
import { EventEmitter } from '@aio-ui/event-emitter';
import { HttpService } from '@aio-ui/http-service';

import '@aio-ui/styles/index.css';
import '@aio-ui/icons/Icons.css';
import '@aio-ui/icons/Flags.css';
import '@aio-ui/skeleton/Skeleton.css';
import './theme.css';
import './player.css';
import './style.css';

import { SinglePageRouter } from './router';
import { components } from './registry';
import { pages } from './pages';
import { loadRegisteredEpisodes } from './episodeRegistry';

interface PlayerState {
  ratio: '9:16' | '16:9';
  framing: 'fit' | 'fill';
  zoom: number;
  duration: number;
  time: number;
  playing: boolean;
  speed: number;
}

const state: PlayerState = {
  ratio: '9:16', framing: 'fit', zoom: 1, duration: 58,
  time: 0, playing: false, speed: 1,
};

const app = new AioApp({
  container: '#app',
  defaultRoute: 'home',
  theme: 'default',
  source: { pages },
})
  .registerModule(components)
  .registerModule(SinglePageRouter)
  .registerModule(DOMRenderer)
  .registerModule(AppStorage, { driver: globalThis.localStorage })
  .registerModule(EventEmitter)
  .registerModule(HttpService)
  .registerModule(ThemeRenderer, { themes: [new DefaultTheme()] });

await app.render();

const aioIdMap: Record<string, string> = {
  episodesource: 'episodeSource',
  sceneselect: 'sceneSelect',
  durationinput: 'durationInput',
  imageinput: 'imageInput',
  bgminput: 'bgmInput',
  volumeinput: 'volumeInput',
  speedselect: 'speedSelect',
  ratioselect: 'ratioSelect',
  framingselect: 'framingSelect',
  zoominput: 'zoomInput',
  formatselect: 'formatSelect',
};
for (const [generatedId, expectedId] of Object.entries(aioIdMap)) {
  const control = document.getElementById(generatedId);
  if (control) control.id = expectedId;
}

function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Missing element: ${selector}`);
  return element;
}

const canvas = getElement<HTMLCanvasElement>('#canvas');
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
const stage = getElement<HTMLElement>('#stage');
const scrubber = getElement<HTMLInputElement>('#scrubber');
const timeOutput = getElement<HTMLOutputElement>('#timeOutput');
const durationInput = getElement<HTMLInputElement>('#durationInput');
const sceneSelect = getElement<HTMLSelectElement>('#sceneSelect');
const episodeSource = getElement<HTMLSelectElement>('#episodeSource');

const registrations = loadRegisteredEpisodes();
let episode = registrations[0]?.episode ?? null;
let previousTime = performance.now();

function populateEpisode(index: number) {
  episode = registrations[index]?.episode ?? null;
  if (!episode) return;
  state.time = 0;
  state.duration = episode.meta.totalDuration;
  durationInput.value = String(state.duration);
  scrubber.max = String(state.duration);
  sceneSelect.innerHTML = episode.meta.scenes
    .map((scene) => `<option value="${scene.id}">Scene ${String(scene.id).padStart(2, '0')} · ${scene.duration}s</option>`)
    .join('');
  render();
}

if (registrations.length) {
  episodeSource.innerHTML = registrations
    .map((registration, index) => `<option value="${index}">${registration.title}</option>`)
    .join('');
  populateEpisode(0);
}

function getSceneAt(time: number) {
  return episode?.getSceneAt(time);
}

function render() {
  if (episode) {
    const scene = episode.drawFrame(ctx, canvas.width, canvas.height, state.time);
    ctx.fillStyle = 'rgba(23,25,29,0.82)';
    ctx.fillRect(canvas.width * 0.055, canvas.height * 0.055, canvas.width * 0.90, canvas.height * 0.055);
    ctx.fillStyle = '#fffdf7';
    ctx.font = `700 ${Math.max(18, canvas.width * 0.018)}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(`Scene ${String(scene.id).padStart(2, '0')} · ${scene.title}`, canvas.width * 0.075, canvas.height * 0.09);
  }
  const scene = getSceneAt(state.time);
  if (scene && sceneSelect.value !== String(scene.id)) sceneSelect.value = String(scene.id);
  scrubber.value = String(state.time);
  timeOutput.value = `${state.time.toFixed(1)}s`;
}

function resizeCanvas() {
  if (state.ratio === '9:16') {
    canvas.width = 1080;
    canvas.height = 1920;
  } else {
    canvas.width = 1920;
    canvas.height = 1080;
  }
  stage.className = `stage ${state.ratio === '9:16' ? 'vertical' : 'horizontal'}`;
  stage.dataset.framing = state.framing;
  render();
}

function tick(now: number) {
  const delta = Math.min((now - previousTime) / 1000, 0.05);
  previousTime = now;
  if (state.playing) {
    state.time = Math.min(state.duration, state.time + delta * state.speed);
    if (state.time >= state.duration) {
      state.time = state.duration;
      state.playing = false;
      getElement<HTMLButtonElement>('#playButton').textContent = 'Play';
    }
  }
  render();
  requestAnimationFrame(tick);
}

getElement<HTMLButtonElement>('#playButton').addEventListener('click', () => {
  if (state.time >= state.duration) state.time = 0;
  state.playing = !state.playing;
  getElement<HTMLButtonElement>('#playButton').textContent = state.playing ? 'Pause' : 'Play';
});
getElement<HTMLButtonElement>('#replayButton').addEventListener('click', () => { state.time = 0; state.playing = false; render(); });
scrubber.addEventListener('input', (event) => { state.time = Number((event.target as HTMLInputElement).value); render(); });
sceneSelect.addEventListener('change', (event) => { const scene = episode?.meta.scenes.find((item) => item.id === Number((event.target as HTMLSelectElement).value)); if (scene) { state.time = scene.start; render(); } });
episodeSource.addEventListener('change', (event) => populateEpisode(Number((event.target as HTMLSelectElement).value)));
durationInput.addEventListener('input', (event) => { state.duration = Number((event.target as HTMLInputElement).value) || 58; scrubber.max = String(state.duration); });
getElement<HTMLSelectElement>('#ratioSelect').addEventListener('change', (event) => { state.ratio = (event.target as HTMLSelectElement).value === '16:9' ? '16:9' : '9:16'; resizeCanvas(); });
getElement<HTMLSelectElement>('#framingSelect').addEventListener('change', (event) => { state.framing = (event.target as HTMLSelectElement).value === 'Fill' ? 'fill' : 'fit'; stage.dataset.framing = state.framing; });
getElement<HTMLInputElement>('#zoomInput').addEventListener('input', (event) => { canvas.style.setProperty('--stage-zoom', (event.target as HTMLInputElement).value); });
getElement<HTMLSelectElement>('#speedSelect').addEventListener('change', (event) => { state.speed = Number((event.target as HTMLSelectElement).value.replace('x', '')); });
getElement<HTMLButtonElement>('#fullscreenButton').addEventListener('click', async () => { if (!document.fullscreenElement) await document.documentElement.requestFullscreen(); else await document.exitFullscreen(); });
getElement<HTMLButtonElement>('#hideUi').addEventListener('click', () => document.body.classList.toggle('ui-hidden'));
window.addEventListener('keydown', (event) => { if (event.code === 'Space') { event.preventDefault(); getElement<HTMLButtonElement>('#playButton').click(); } if (event.key.toLowerCase() === 'h') document.body.classList.toggle('ui-hidden'); });

resizeCanvas();
requestAnimationFrame(tick);
