import ProgressBar from "./progressBar.js";
import SoundManager from "./sound.js";
export default class MemoryGame {
    private progressBar;
    private cards;
    private audioObj;
    private pairCards;
    private isProcessing;
    private matchedSet;
    constructor(progressBar: ProgressBar, cards: HTMLDivElement[], audioObj: SoundManager);
    private setUpGame;
    private handleCard;
    private checkMatch;
}
//# sourceMappingURL=memoryGame.d.ts.map