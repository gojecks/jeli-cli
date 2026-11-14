const chokidar = require('chokidar');
const path = require('path');
module.exports = async(foldersConfig, callback) => {
    /**
     * start watching for file changes
     */
    const watchPaths = ['.'].concat(foldersConfig.resolveAliasPaths);
    // the project's own dependencies and build/test output never trigger a rebuild; aliased paths
    // (often a sibling's dist/) are always watched
    const ownNoise = /(^|[\/\\])(node_modules|dist|coverage|playwright-report|test-results)([\/\\]|$)/;
    const isAliased = p => foldersConfig.resolveAliasPaths.some(alias => p === alias || p.startsWith(alias + path.sep));
    // files the app pulls in with require() (e.g. .api/api.json) - watched even under a dot folder or outside sourceRoot
    let requiredFiles = new Set();
    const isRequired = p => requiredFiles.has(path.resolve(p));
    const watcher = chokidar.watch(watchPaths, {
        ignored: p => !isRequired(p) && (/(^|[\/\\])\../.test(p) || (!isAliased(path.resolve(p)) && ownNoise.test(p))),
        persistent: true,
        ignoreInitial: true
    });

    // sourceRoot can be nested (projects/admin), so match the whole prefix
    const roots = foldersConfig.root.map(root => path.normalize(root + path.sep));
    const isInRoot = file => roots.some(root => (file + path.sep).startsWith(root));

    let timer = null; // property to hold our timer
    const setTimer = (event, path) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout (() => {
            const filePath = foldersConfig.resolveAliasPaths.find(k => path.includes(k));
            if (filePath) callback(event, filePath, true);            
            timer = null;
        }, 3000);
    };

    // watcher.add()
    watcher.on('all', (event, path) => {
        if (isRequired(path) && ['add', 'change'].includes(event)) {
            return callback(path, event);
        }

        if (isInRoot(path)) {
            return callback(path, event);
        }

        if (event == 'unlinkDir' && foldersConfig.resolveAliasPaths.includes(path)) {
            var watchedPaths = watcher.getWatched();
            // we add back the path to be watched if removed from watcher list
            if (!watchedPaths[path]){
                watcher.options.ignoreInitial = false;
                watcher.add(path);
            }
        }

        if (event == 'addDir' && foldersConfig.resolveAliasPaths.includes(path)){
            console.log(`Alias Path<${path}> changed`);
            // we wait for 3 secs before triggering callback
            watcher.options.ignoreInitial = true;
            return setTimer(event, path);
        }

        if (['add', 'change'].includes(event) && foldersConfig.resolveAliasPaths.some(k => path.includes(k))) {
            setTimer(event, path);
        }
    });

    // called after every build: starts watching files that a build newly required
    const refreshRequired = () => {
        const next = new Set((foldersConfig.requiredFiles ? foldersConfig.requiredFiles() : []).map(file => path.resolve(file)));
        const added = [...next].filter(file => !requiredFiles.has(file));
        requiredFiles = next;
        if (added.length) watcher.add(added);
    };
    refreshRequired();

    return { refreshRequired, close: () => watcher.close() };
};