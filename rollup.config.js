const typescript = require("@rollup/plugin-typescript");

module.exports = {
  input: "src/MyTaskList.ts",
  output: {
    file: "dist/js/bundle.js",
    format: "iife",
    sourcemap: true,
  },
  plugins: [
    typescript({
      tsconfig: "./tsconfig.json",
    }),
  ],
};
