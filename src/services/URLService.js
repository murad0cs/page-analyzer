const fetch = require('node-fetch');

class URLService {
    static async fetchHTML(url) {
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.text();
        } catch (error) {
            throw new Error(`Failed to fetch URL: ${error.message}`);
        }
    }

    static isURL(target) {
        return target.startsWith('http://') || target.startsWith('https://');
    }
}

module.exports = URLService;