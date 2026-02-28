export default class ProgressBar {
  private progressElement: HTMLDivElement | null;
  private matchedPairs: number;
  private totalPairs: number;

  constructor(progressElement: HTMLDivElement | null) {
    this.progressElement = progressElement;
    this.matchedPairs = 0;
    this.totalPairs = 0;
  }

  setTotalPairs(total: number): void {
    this.totalPairs = total;
  }

  incrementMatches(): void {
    this.matchedPairs++;
    this.update();
  }

  private update(): void {
      const percentage = (this.matchedPairs / this.totalPairs) * 100;
      (this.progressElement as HTMLElement).style.width = percentage + '%';
      (this.progressElement as HTMLElement).textContent = Math.round(percentage) + '%';
  }
}