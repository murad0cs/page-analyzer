# Page Analyzer

A modular Node.js application that analyzes HTML pages to count and categorize links. This tool can process both local HTML files and live websites to extract link statistics and identify the most common link texts.

## Installation

**Requirements:**
- Node.js 20.10.0 or higher
- npm

1. Clone the project:
```bash
git clone https://github.com/murad0cs/page-analyzer.git
cd page-analyzer
```

2. Install dependencies:
```bash
npm install
```

## How to Run

### Command Line Interface

```bash
# Analyze default sample.html file
node analyzer.js

# Analyze a specific HTML file
node analyzer.js path/to/your/file.html

# Analyze any live website
node analyzer.js https://example.com

# Get JSON output only
node analyzer.js sample.html json
```

### Web Interface

1. Start the server:
```bash
node server.js
```

2. Open your browser to: `http://localhost:3001`

3. Use the web interface to:
   - Analyze the sample.html file
   - Input any live URL for analysis

## Quick Test

```bash
# Test everything works
npm install
node analyzer.js
node server.js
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

## Project Structure

```
page-analyzer/
├── src/
│   ├── index.js              # Main exports
│   ├── PageAnalyzer.js       # Core analyzer class
│   ├── models/
│   │   └── AnalysisResult.js # Result data model
│   ├── services/
│   │   ├── HTMLParser.js     # HTML parsing logic
│   │   ├── FileService.js    # File operations
│   │   └── URLService.js     # URL operations
│   └── utils/
│       ├── LinkCounter.js    # Counting utilities
│       └── OutputFormatter.js # Output formatting
├── public/
│   └── index.html           # Web interface
├── analyzer.js              # CLI entry point
├── server.js               # Web server
├── sample.html             # Test file
└── README.md               # This file
```

## Technical Stack

- **Node.js**: Server-side JavaScript runtime
- **Express**: Web framework for API endpoints  
- **Cheerio**: Server-side jQuery for HTML parsing
- **Vanilla JS**: Frontend without additional frameworks
- **CSS3**: Modern styling with flexbox and grid
- **Modular Architecture**: Clean separation of concerns

## Testing

### Manual Testing
```bash
# Test CLI with sample file
node analyzer.js

# Test CLI with live URL
node analyzer.js https://roadgenius.com/campers/australia/

# Test web interface
node server.js
# Then visit http://localhost:3001
```

### Expected Results (sample.html)
- Exact "Tasmania" matches: 2
- Contains "Tasmania": 4  
- Total links: 8
- Top link texts include "Tasmania", "TASMANIA", "Hobart, Tasmania"