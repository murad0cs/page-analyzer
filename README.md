# Page Analyzer

A Node.js application that analyzes HTML pages to count and categorize links. This tool can process both local HTML files and live websites to extract link statistics and identify the most common link texts.

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Run the analyzer:
```bash
# Analyze sample.html
node analyzer.js

# Analyze live URL
node analyzer.js https://roadgenius.com/campers/australia/

# Run web interface
npm run serve
# Then open http://localhost:3001
```

## Sample Output

When analyzing the provided sample.html:
```json
{
  "exactMatch": 1,
  "contains": 3,
  "topLinks": [
    {"text": "Tasmania", "count": 1},
    {"text": "Hobart, Tasmania", "count": 1},
    {"text": "TASMANIA", "count": 1},
    {"text": "Tasmanian Guide", "count": 1},
    {"text": "Australia", "count": 1}
  ]
}
```

## Development Notes

### Technical Approach
- Built the core link counting algorithm from scratch
- Used Cheerio for reliable HTML parsing
- Implemented both command-line and web interfaces
- Added case-insensitive matching for accurate results

### Challenges Solved
- Case-insensitive text matching across different HTML structures
- Supporting both local files and live URLs in one codebase
- Creating a clean, responsive web interface
- Proper error handling for network requests

### Future Enhancements
- Unit testing with Jest framework
- Link URL extraction (not just text content)
- Multi-page crawling capabilities
- Export to CSV/Excel formats
- Link validation and broken link detection
- Caching for improved performance
- Enhanced statistics (internal vs external links)

## Key Features

- Exact text matching (case-insensitive)
- Contains text matching  
- Top 5 most common link texts
- Local file analysis
- Live URL analysis (bonus feature)
- Web interface with real-time results
- JSON and console output formats  

## Technical Stack

- **Node.js**: Server-side JavaScript runtime
- **Express**: Web framework for API endpoints  
- **Cheerio**: Server-side jQuery for HTML parsing
- **Vanilla JS**: Frontend without additional frameworks
- **CSS3**: Modern styling with flexbox and grid