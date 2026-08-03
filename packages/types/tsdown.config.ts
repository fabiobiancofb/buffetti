import type { Plugin } from 'rolldown';

import fs from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { defineConfig } from 'tsdown';

const isWatch = process.env.TSDOWN_WATCH_MODE === '1';

const cleanStaleFilesPlugin = (): Plugin => {
  return {
    name: 'clean-stale-files',

    writeBundle(options, bundle): void {
      const hasExtension =
        options.format === 'cjs'
          ? /\.(d\.t|j)s(\.map)?$/
          : /\.(d\.mt|mj)s(\.map)?$/;

      const outDir = options.dir;
      if (!outDir || !fs.existsSync(outDir)) return;

      const existingFiles = fs.readdirSync(outDir, { recursive: true });

      const newlyBuiltFiles = new Set(Object.keys(bundle));

      for (const file of existingFiles) {
        const relativePath = file.toString();
        const absolutePath = path.join(outDir, relativePath);

        if (fs.statSync(absolutePath).isDirectory()) {
          try {
            fs.rmdirSync(absolutePath);
          } catch {
            // Ignored
          }
          continue;
        }

        const normalizedPath = relativePath.split(path.sep).join('/');

        if (
          hasExtension.test(normalizedPath) &&
          !newlyBuiltFiles.has(normalizedPath)
        ) {
          try {
            fs.unlinkSync(absolutePath);
          } catch {
            // Ignored
          }

          const dirPath = path.dirname(absolutePath);
          try {
            fs.rmdirSync(dirPath);
          } catch {
            // Ignored
          }
        }
      }
    },
  };
};

interface ExportConditionsSrc {
  types: string;
  default: string;
}

type ExportConditions = {
  import:
    | ExportConditionsSrc
    | {
        browser: ExportConditionsSrc;
        node: ExportConditionsSrc;
      };
  require:
    | ExportConditionsSrc
    | {
        browser: ExportConditionsSrc;
        node: ExportConditionsSrc;
      };
};

type PackageExports = Record<string, ExportConditions>;

const generateExports = (outDir: string) => {
  if (!fs.existsSync(outDir)) return;

  const pkgPath = path.resolve(process.cwd(), 'package.json');
  if (!fs.existsSync(pkgPath)) return;

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8')) as {
    exports?: PackageExports;
    [key: string]: unknown;
  };
  const files = fs.readdirSync(outDir, { recursive: true });

  const newExports: PackageExports = {};
  const dirName =
    path.relative(process.cwd(), outDir).split(path.sep).join('/') || 'dist';

  const jsFiles = files.filter((file) => {
    const relativePath = file.toString().split(path.sep).join('/');
    return (
      (relativePath.endsWith('.js') || relativePath.endsWith('.mjs')) &&
      !relativePath.startsWith('_virtual/') &&
      relativePath !== '_virtual'
    );
  });

  const baseFiles = new Map<
    string,
    { hasBrowser: boolean; hasNode: boolean }
  >();

  for (const file of jsFiles) {
    const relativePath = file.toString().split(path.sep).join('/');

    const isBrowser = /\.browser\.(mjs|js)$/.test(relativePath);
    const isNode = /\.node\.(mjs|js)$/.test(relativePath);

    if (isBrowser || isNode) {
      const baseName = relativePath.replace(/\.(browser|node)\.(js|mjs)$/, '');

      if (!baseFiles.has(baseName)) {
        baseFiles.set(baseName, { hasBrowser: false, hasNode: false });
      }

      const info = baseFiles.get(baseName)!;
      if (isBrowser) info.hasBrowser = true;
      if (isNode) info.hasNode = true;
      baseFiles.set(baseName, info);
    } else {
      const baseName = relativePath.replace(/\.(js|mjs)$/, '');
      if (!baseFiles.has(baseName)) {
        baseFiles.set(baseName, { hasBrowser: false, hasNode: false });
      }
    }
  }

  for (const [baseName, { hasBrowser, hasNode }] of baseFiles) {
    const exportKey =
      baseName === 'index' ? '.' : './' + baseName.replace(/\/index$/, '');

    if (hasBrowser && hasNode) {
      newExports[exportKey] = {
        import: {
          browser: {
            types: `./${dirName}/${baseName}.browser.d.ts`,
            default: `./${dirName}/${baseName}.browser.mjs`,
          },
          node: {
            types: `./${dirName}/${baseName}.node.d.ts`,
            default: `./${dirName}/${baseName}.node.mjs`,
          },
        },
        require: {
          browser: {
            types: `./${dirName}/${baseName}.browser.d.ts`,
            default: `./${dirName}/${baseName}.browser.js`,
          },
          node: {
            types: `./${dirName}/${baseName}.node.d.ts`,
            default: `./${dirName}/${baseName}.node.js`,
          },
        },
      };
    } else {
      newExports[exportKey] = {
        import: {
          types: `./${dirName}/${baseName}.d.ts`,
          default: `./${dirName}/${baseName}.mjs`,
        },
        require: {
          types: `./${dirName}/${baseName}.d.ts`,
          default: `./${dirName}/${baseName}.js`,
        },
      };
    }
  }

  if (baseFiles.has('index')) {
    const indexInfo = baseFiles.get('index')!;
    if (indexInfo.hasBrowser && indexInfo.hasNode) {
      newExports['.'] = newExports['./index'];
      delete newExports['./index'];
    }
  }

  const sortedExports = Object.keys(newExports)
    .sort((a, b) => (a === '.' ? -1 : b === '.' ? 1 : a.localeCompare(b)))
    // oxlint-disable-next-line unicorn/no-array-reduce
    .reduce<PackageExports>((acc, key) => {
      acc[key] = newExports[key];
      return acc;
    }, {});

  if (!isDeepStrictEqual(pkg.exports, sortedExports)) {
    pkg.exports = sortedExports;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');
    // oxlint-disable-next-line no-console
    console.log('\x1b[32m%s\x1b[0m', '📦 package.json exports updated!');
  }
};

export default defineConfig((options) => ({
  entry: ['src/**/*.ts'],
  format: ['cjs', 'esm'],
  clean: !isWatch && !options.watch,
  dts: true,
  logLevel: 'warn',
  sourcemap: true,
  unbundle: true,
  outExtensions: ({ format }) => ({ js: format === 'cjs' ? '.js' : '.mjs' }),
  deps: {
    neverBundle: [/^[^./]/],
    skipNodeModulesBundle: true,
    onlyBundle: false,
  },
  plugins: isWatch || options.watch ? [cleanStaleFilesPlugin()] : undefined,
  failOnWarn: true,
  onSuccess(options) {
    generateExports(options.outDir);
  },
}));
