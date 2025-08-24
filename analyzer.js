
const PageAnalyzer = require('./src/PageAnalyzer');
const URLService = require('./src/services/URLService');
const path = require('path');

async function main() {
    const analyzer = new PageAnalyzer();
    
    const args = process.argv.slice(2);
    const target = args[0] || 'sample.html'; // default to sample file
    const outputFormat = args[1] || 'console';
    
    try {
        let results;
        
        // check if it's a URL or local file
        if (URLService.isURL(target)) {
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

if (require.main === module) {
    main();
}