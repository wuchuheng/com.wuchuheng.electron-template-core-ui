import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.tsx'],
  format: ['esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: true,
  target: 'esnext',
  external: ['react', 'react-dom', 'antd', '@ant-design/icons'],
  outExtension() {
    return {
      js: '.mjs',
    };
  },
});
