class LinkCounter {
    static countMatches(linkText, searchTerm) {
        const lowerText = linkText.toLowerCase();
        const lowerTerm = searchTerm.toLowerCase();
        
        return {
            exact: lowerText === lowerTerm,
            contains: lowerText.includes(lowerTerm)
        };
    }

    static getTopLinks(linkTextCount, limit = 5) {
        return Object.entries(linkTextCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([text, count]) => ({ text, count }));
    }

    static trackFrequency(linkTextCount, linkText) {
        linkTextCount[linkText] = (linkTextCount[linkText] || 0) + 1;
    }
}

module.exports = LinkCounter;