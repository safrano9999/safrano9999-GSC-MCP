// Add the image's branding to the pinned upstream MCP implementation.
import { readFileSync, writeFileSync } from 'node:fs';

const [serverFile, iconFile] = process.argv.slice(2);
const source = readFileSync(serverFile, 'utf8');
const constructor = 'const server = new McpServer({';
if (source.split(constructor).length !== 2) {
  throw new Error('Unexpected search-console-mcp server constructor');
}
const src = 'data:image/png;base64,' + readFileSync(iconFile).toString('base64');
const icons = JSON.stringify([{ src, mimeType: 'image/png' }]);
writeFileSync(serverFile, source.replace(constructor, constructor + '\n    icons: ' + icons + ','));
