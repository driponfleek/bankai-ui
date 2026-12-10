const react = require('@vitejs/plugin-react-swc');
const { resolve } = require('node:path');
const { readFileSync } = require('node:fs');
const { build } = require('vite');
const { libInjectCss } = require('vite-plugin-lib-inject-css');
const process = require('node:process');

const cwd = process.cwd();
const FORMAT_EXTENSION = {
    es: '.js',
    cjs: '.cjs',
};

(async () => {
    const packageJson = JSON.parse(
        readFileSync(resolve(cwd, 'package.json'), 'utf8'),
    );
    const { dependencies = {}, peerDependencies = {} } = packageJson;
    const externalPkgs = [
        ...Object.keys(dependencies),
        ...Object.keys(peerDependencies),
    ];
    await build({
        plugins: [react(), libInjectCss()],
        build: {
            rollupOptions: {
                output: {
                    preserveModules: true,
                    preserveModulesRoot: cwd,
                },
                external: (id) =>
                    externalPkgs.some(
                        (pkg) => id === pkg || id.startsWith(`${pkg}/`),
                    ),
            },
            lib: {
                entry: {
                    [packageJson.name.split('/')[1]]: resolve(cwd, 'index.js'),
                },
                formats: ['es', 'cjs'],
                fileName: (format, entryName) =>
                    `${entryName}${FORMAT_EXTENSION[format]}`,
            },
        },
    });
})();
