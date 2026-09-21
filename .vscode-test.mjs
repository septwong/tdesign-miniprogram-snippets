import { existsSync } from 'node:fs';
import { defineConfig } from '@vscode/test-cli';

const localVSCode = '/Applications/Visual Studio Code.app/Contents/MacOS/Code';

export default defineConfig({
	files: 'out/test/**/*.test.js',
	...(existsSync(localVSCode) && {
		useInstallation: { fromPath: localVSCode },
	}),
});
