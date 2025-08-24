const fs = require('fs').promises;

class FileService {
    static async readFile(filePath) {
        try {
            return await fs.readFile(filePath, 'utf8');
        } catch (error) {
            throw new Error(`Failed to read file: ${error.message}`);
        }
    }
}

module.exports = FileService;