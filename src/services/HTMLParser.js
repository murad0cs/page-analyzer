const cheerio = require('cheerio');
const LinkCounter = require('../utils/LinkCounter');
const AnalysisResult = require('../models/AnalysisResult');

class HTMLParser {
    static analyze(html) {
        const $ = cheerio.load(html);
        const result = new AnalysisResult();
        const links = [];
        const linkTextCount = {};
        
        result.reset();
        
        // extract text from all anchor tags
        $('a').each((index, element) => {
            const linkText = $(element).text().trim();
            
            if (linkText) {
                links.push(linkText);
                
                const matches = LinkCounter.countMatches(linkText, 'tasmania');
                
                if (matches.exact) {
                    result.exactMatch++;
                }
                
                if (matches.contains) {
                    result.contains++;
                }
                
                LinkCounter.trackFrequency(linkTextCount, linkText);
            }
        });
        
        // sort by frequency, take top 5
        result.topLinks = LinkCounter.getTopLinks(linkTextCount, 5);
        result.setStats(links.length, Object.keys(linkTextCount).length);
        
        return result;
    }
}

module.exports = HTMLParser;