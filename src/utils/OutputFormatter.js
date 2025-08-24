class OutputFormatter {
    static formatResults(results) {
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

    static formatJSON(results) {
        return JSON.stringify(results.toJSON(), null, 2);
    }
}

module.exports = OutputFormatter;