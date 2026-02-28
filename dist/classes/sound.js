export default class SoundManager {
    fullTrack;
    switchTrack;
    goodTrack;
    badTrack;
    mainSoundObj = new Audio();
    secondorySoundObj = new Audio();
    constructor(fullTrack, switchTrack, goodTrack, badTrack) {
        this.fullTrack = fullTrack;
        this.switchTrack = switchTrack;
        this.goodTrack = goodTrack;
        this.badTrack = badTrack;
    }
    initializeMain() {
        this.mainSoundObj.src = this.fullTrack;
        this.mainSoundObj.loop = true;
        this.mainSoundObj.autoplay = true;
        this.mainSoundObj.play();
    }
    playFlip() {
        this.playEffect(this.switchTrack);
    }
    playGood() {
        this.playEffect(this.goodTrack);
    }
    playBad() {
        this.playEffect(this.badTrack);
    }
    playEffect(track) {
        this.secondorySoundObj.src = track;
        this.secondorySoundObj.play();
    }
}
//# sourceMappingURL=sound.js.map