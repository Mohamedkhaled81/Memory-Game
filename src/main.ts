import MemoryGame from "./classes/memoryGame.js";
import ProgressBar from "./classes/progressBar.js";
import SoundManager from "./classes/sound.js";


const cards: HTMLDivElement[] = [...document.querySelectorAll<HTMLDivElement>('.card')];
const progressBarElement: HTMLDivElement | null = document.querySelector<HTMLDivElement>('.progress-bar');

const soundManager = new SoundManager(
    "./static/audio/fulltrack.mp3",
    "./static/audio/flip.mp3",
    "./static/audio/good.mp3",
    "./static/audio/fail.mp3"
)
const progressBar = new ProgressBar(progressBarElement);
const memoryGame = new MemoryGame(progressBar, cards, soundManager);
