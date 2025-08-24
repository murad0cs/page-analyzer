const PageAnalyzer = require('./PageAnalyzer');
const AnalysisResult = require('./models/AnalysisResult');
const HTMLParser = require('./services/HTMLParser');
const FileService = require('./services/FileService');
const URLService = require('./services/URLService');
const LinkCounter = require('./utils/LinkCounter');
const OutputFormatter = require('./utils/OutputFormatter');

module.exports = {
    PageAnalyzer,
    AnalysisResult,
    HTMLParser,
    FileService,
    URLService,
    LinkCounter,
    OutputFormatter
};