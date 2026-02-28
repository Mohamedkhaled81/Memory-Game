export default class ProgressBar {
    private progressElement;
    private matchedPairs;
    private totalPairs;
    constructor(progressElement: HTMLDivElement | null);
    setTotalPairs(total: number): void;
    incrementMatches(): void;
    private update;
}
//# sourceMappingURL=progressBar.d.ts.map