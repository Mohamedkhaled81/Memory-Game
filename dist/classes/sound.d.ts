export default class SoundManager {
    private fullTrack;
    private switchTrack;
    private goodTrack;
    private badTrack;
    private mainSoundObj;
    private secondorySoundObj;
    constructor(fullTrack: string, switchTrack: string, goodTrack: string, badTrack: string);
    initializeMain(): void;
    playFlip(): void;
    playGood(): void;
    playBad(): void;
    private playEffect;
}
//# sourceMappingURL=sound.d.ts.map