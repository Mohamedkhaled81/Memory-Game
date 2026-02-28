export default class SoundManager {
    private mainSoundObj: HTMLAudioElement = new Audio();
    private secondorySoundObj: HTMLAudioElement = new Audio();

    constructor(
        private fullTrack: string,
        private switchTrack: string,
        private goodTrack: string,
        private badTrack: string
    ){}
    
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

    private playEffect(track: string) {
        this.secondorySoundObj.src = track;
        this.secondorySoundObj.play()
    }
}