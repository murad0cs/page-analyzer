const HTMLParser = require('./services/HTMLParser');
const FileService = require('./services/FileService');
const URLService = require('./services/URLService');
const OutputFormatter = require('./utils/OutputFormatter');

class PageAnalyzer {
    constructor() {
        this.results = null;
    }

    analyzeHTML(html) {
        this.results = HTMLParser.analyze(html);
        return this.results;
    }

    async analyzeFile(filePath) {
        console.log(`\nAnalyzing file: ${filePath}\n`);
        const html = await FileService.readFile(filePath);
        return this.analyzeHTML(html);
    }

    async analyzeURL(url) {
        console.log(`\nFetching URL: ${url}\n`);
        const html = await URLService.fetchHTML(url);
        return this.analyzeHTML(html);
    }

    formatResults(results) {
        return OutputFormatter.formatResults(results);
    }

    formatJSON(results) {
        return OutputFormatter.formatJSON(results);
    }
}

module.exports = PageAnalyzer;