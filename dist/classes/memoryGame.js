export default class MemoryGame {
    progressBar;
    cards;
    audioObj;
    pairCards;
    isProcessing;
    matchedSet;
    constructor(progressBar, cards, audioObj) {
        this.progressBar = progressBar;
        this.cards = cards;
        this.audioObj = audioObj;
        this.cards = cards;
        this.pairCards = [];
        this.matchedSet = new Set();
        this.progressBar = progressBar;
        this.isProcessing = false;
        this.audioObj = audioObj;
        this.setUpGame();
    }
    setUpGame() {
        this.audioObj.initializeMain();
        this.progressBar.setTotalPairs(this.cards.length / 2);
        this.cards.forEach(card => {
            card.addEventListener('click', () => this.handleCard(card));
        });
    }
    handleCard(cardElement) {
        if (this.isProcessing)
            return;
        if (this.pairCards.includes(cardElement) || this.matchedSet.has(cardElement.id)) {
            return;
        }
        this.audioObj.playFlip();
        cardElement.classList.add('flipped');
        this.pairCards.push(cardElement);
        if (this.pairCards.length === 2) {
            this.isProcessing = true;
            this.checkMatch();
        }
    }
    checkMatch() {
        const [card1, card2] = this.pairCards;
        if (!card1 || !card2)
            return;
        const img1 = card1.querySelector('.back img');
        const img2 = card2.querySelector('.back img');
        if (!img1 || !img2)
            return;
        if (img1.src === img2.src) {
            this.audioObj.playGood();
            this.matchedSet.add(card1.id);
            this.matchedSet.add(card2.id);
            this.progressBar.incrementMatches();
            this.pairCards = [];
            this.isProcessing = false;
        }
        else {
            setTimeout(() => {
                this.audioObj.playBad();
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                this.pairCards = [];
                this.isProcessing = false;
            }, 1000);
        }
    }
}
//# sourceMappingURL=memoryGame.js.map