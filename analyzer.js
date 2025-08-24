
const fs = require('fs').promises;
const cheerio = require('cheerio');
const fetch = require('node-fetch');
const path = require('path');

class PageAnalyzer {
    constructor() {
        this.results = {
            exactMatch: 0,
            contains: 0,
            topLinks: []
        };
    }

    analyzeHTML(html) {
        const $ = cheerio.load(html);
        const links = [];
        const linkTextCount = {}; // track frequency of each link text
        
        this.results.exactMatch = 0;
        this.results.contains = 0;
        
        // extract text from all anchor tags
        $('a').each((index, element) => {
            const linkText = $(element).text().trim();
            
            if (linkText) {
                links.push(linkText);
                
                if (linkText.toLowerCase() === 'tasmania') {
                    this.results.exactMatch++;
                }
                
                if (linkText.toLowerCase().includes('tasmania')) {
                    this.results.contains++;
                }
                
                linkTextCount[linkText] = (linkTextCount[linkText] || 0) + 1;
            }
        });
        
        // sort by frequency, take top 5
        const sortedLinks = Object.entries(linkTextCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([text, count]) => ({ text, count }));
        
        this.results.topLinks = sortedLinks;
        
        this.results.totalLinks = links.length;
        this.results.uniqueLinks = Object.keys(linkTextCount).length;
        
        return this.results;
    }

    async analyzeFile(filePath) {
        try {
            console.log(`\nAnalyzing file: ${filePath}\n`);
            const html = await fs.readFile(filePath, 'utf8');
            return this.analyzeHTML(html);
        } catch (error) {
            throw new Error(`Failed to read file: ${error.message}`);
        }
    }

    async analyzeURL(url) {
        try {
            console.log(`\nFetching URL: ${url}\n`);
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const html = await response.text();
            return this.analyzeHTML(html);
        } catch (error) {
            throw new Error(`Failed to fetch URL: ${error.message}`);
        }
    }

    formatResults(results) {
        let output = '='.repeat(50) + '\n';
        output += 'PAGE ANALYSIS RESULTS\n';
        output += '='.repeat(50) + '\n\n';
        
        output += `Links with text exactly "Tasmania": ${results.exactMatch}\n`;
        output += `Links containing "Tasmania": ${results.contains}\n`;
        output += `Total links found: ${results.totalLinks}\n`;
        output += `Unique link texts: ${results.uniqueLinks}\n\n`;
        
        output += 'Top 5 Most Common Link Texts:\n';
        output += '-'.repeat(30) + '\n';
        
        results.topLinks.forEach((link, index) => {
            output += `${index + 1}. "${link.text}" - appears ${link.count} time${link.count > 1 ? 's' : ''}\n`;
        });
        
        output += '\n' + '='.repeat(50) + '\n';
        
        return output;
    }

    formatJSON(results) {
        const output = {
            exactMatch: results.exactMatch,
            contains: results.contains,
            topLinks: results.topLinks
        };
        return JSON.stringify(output, null, 2);
    }
}

async function main() {
    const analyzer = new PageAnalyzer();
    
    const args = process.argv.slice(2);
    const target = args[0] || 'sample.html'; // default to sample file
    const outputFormat = args[1] || 'console';
    
    try {
        let results;
        
        // check if it's a URL or local file
        if (target.startsWith('http://') || target.startsWith('https://')) {
            results = await analyzer.analyzeURL(target);
        } else {
            const filePath = path.resolve(target);
            results = await analyzer.analyzeFile(filePath);
        }
        
        if (outputFormat === 'json') {
            console.log('\nJSON Output:');
            console.log(analyzer.formatJSON(results));
        } else {
            console.log(analyzer.formatResults(results));
        }
        
        console.log('\nJSON Format (for submission):');
        console.log(analyzer.formatJSON(results));
        
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

module.exports = PageAnalyzer;

if (require.main === module) {
    main();
}