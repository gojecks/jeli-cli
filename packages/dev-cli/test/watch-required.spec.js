const fs = require('fs');
const os = require('os');
const path = require('path');
const watch = require('../lib/utils/watch');

// polls until the watcher reported something, so the test doesn't depend on chokidar's exact latency
const waitFor = async (check, timeout = 5000) => {
    const start = Date.now();
    while (!check()) {
        if (Date.now() - start > timeout) return false;
        await new Promise(resolve => setTimeout(resolve, 50));
    }
    return true;
};

describe('watch: files the app require()s', () => {
    const cwd = process.cwd();
    let dir;
    let watcher;

    beforeEach(() => {
        dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'jeli-watch-req-')));
        fs.mkdirSync(path.join(dir, 'src'));
        fs.mkdirSync(path.join(dir, '.api'));
        fs.writeFileSync(path.join(dir, 'src', 'main.js'), 'export const a = 1;\n');
        fs.writeFileSync(path.join(dir, '.api', 'api.json'), '[]');
        fs.writeFileSync(path.join(dir, '.api', 'other.json'), '[]');
        process.chdir(dir);
    });

    afterEach(async () => {
        if (watcher) await watcher.close();
        process.chdir(cwd);
        fs.rmSync(dir, { recursive: true, force: true });
    });

    it('reports a change to a required file under a dot folder, and nothing else there', async () => {
        const events = [];
        let required = [path.join(dir, '.api', 'api.json')];
        watcher = await watch({ root: ['src'], resolveAliasPaths: [], requiredFiles: () => required }, (filePath, event) => {
            events.push([path.resolve(filePath), event]);
        });
        await new Promise(resolve => setTimeout(resolve, 300));

        fs.writeFileSync(path.join(dir, '.api', 'other.json'), '[1]');
        fs.writeFileSync(path.join(dir, '.api', 'api.json'), '[{"URL":"/new"}]');
        const apiJson = path.join(dir, '.api', 'api.json');
        const otherJson = path.join(dir, '.api', 'other.json');
        // macOS can repeat a change event, and report setup writes late: only .api events matter here
        const apiEvents = () => events.filter(([file]) => file.startsWith(path.join(dir, '.api')));
        expect(await waitFor(() => apiEvents().length > 0)).toBe(true);
        await new Promise(resolve => setTimeout(resolve, 300));
        expect(apiEvents().some(([file, event]) => file === apiJson && event === 'change')).toBe(true);
        expect(apiEvents().some(([file]) => file === otherJson)).toBe(false);

        // a file required after the first build is watched once the list is refreshed
        required = required.concat(otherJson);
        watcher.refreshRequired();
        await new Promise(resolve => setTimeout(resolve, 300));
        events.length = 0;
        fs.writeFileSync(otherJson, '[2]');
        expect(await waitFor(() => apiEvents().some(([file]) => file === otherJson))).toBe(true);
    }, 15000);
});
