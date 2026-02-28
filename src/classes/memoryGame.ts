import ProgressBar from "./progressBar.js";
import SoundManager from "./sound.js";

export default class MemoryGame {
  private pairCards: HTMLDivElement[];
  private isProcessing: boolean;
  private matchedSet: Set<string>;

  constructor(private progressBar: ProgressBar, private cards: HTMLDivElement[], private audioObj: SoundManager) {
    this.cards = cards;              
    this.pairCards = [];
    this.matchedSet = new Set<string>();
    this.progressBar = progressBar;
    this.isProcessing = false;
    this.audioObj = audioObj;
    this.setUpGame()
  }

  private setUpGame() {
        this.audioObj.initializeMain();
        this.progressBar.setTotalPairs(this.cards.length / 2);
        this.cards.forEach(card => {
        card.addEventListener('click', () => this.handleCard(card));
    });
  }

  private handleCard(cardElement: HTMLDivElement): void {
    if (this.isProcessing) return;
      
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


 private checkMatch(): void {
    const [card1, card2] = this.pairCards;

    if (!card1 || !card2) return;
   
    const img1 = card1.querySelector<HTMLImageElement>('.back img');
    const img2 = card2.querySelector<HTMLImageElement>('.back img');
    
    if (!img1 || !img2) return;
    
    if (img1.src === img2.src) {
        this.audioObj.playGood();

        this.matchedSet.add(card1.id);
        this.matchedSet.add(card2.id);

        this.progressBar.incrementMatches();
        this.pairCards = [];

        this.isProcessing = false;
     } else {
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
