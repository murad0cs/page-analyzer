
const express = require('express');
const PageAnalyzer = require('./analyzer');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static('public')); // serve HTML/CSS/JS files

const analyzer = new PageAnalyzer();

app.post('/api/analyze/file', async (req, res) => {
    try {
        const filePath = path.join(__dirname, 'sample.html');
        const results = await analyzer.analyzeFile(filePath);
        res.json({
            success: true,
            source: 'sample.html',
            results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.post('/api/analyze/url', async (req, res) => {
    try {
        const { url } = req.body;
        
        if (!url) {
            return res.status(400).json({
                success: false,
                error: 'URL is required'
            });
        }
        
        const results = await analyzer.analyzeURL(url);
        res.json({
            success: true,
            source: url,
            results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`\nPage Analyzer Server running at http://localhost:${PORT}`);
    console.log(`Open your browser to see the web interface`);
});