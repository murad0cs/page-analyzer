class AnalysisResult {
    constructor() {
        this.exactMatch = 0;
        this.contains = 0;
        this.topLinks = [];
        this.totalLinks = 0;
        this.uniqueLinks = 0;
    }

    reset() {
        this.exactMatch = 0;
        this.contains = 0;
        this.topLinks = [];
        this.totalLinks = 0;
        this.uniqueLinks = 0;
    }

    setStats(totalLinks, uniqueLinks) {
        this.totalLinks = totalLinks;
        this.uniqueLinks = uniqueLinks;
    }

    toJSON() {
        return {
            exactMatch: this.exactMatch,
            contains: this.contains,
            topLinks: this.topLinks
        };
    }
}

module.exports = AnalysisResult;