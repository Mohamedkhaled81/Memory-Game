export default class ProgressBar {
    progressElement;
    matchedPairs;
    totalPairs;
    constructor(progressElement) {
        this.progressElement = progressElement;
        this.matchedPairs = 0;
        this.totalPairs = 0;
    }
    setTotalPairs(total) {
        this.totalPairs = total;
    }
    incrementMatches() {
        this.matchedPairs++;
        this.update();
    }
    update() {
        const percentage = (this.matchedPairs / this.totalPairs) * 100;
        this.progressElement.style.width = percentage + '%';
        this.progressElement.textContent = Math.round(percentage) + '%';
    }
}
//# sourceMappingURL=progressBar.js.map