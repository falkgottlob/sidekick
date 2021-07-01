import { Configuration } from "webpack";
import * as path from "path";

const config: Configuration = {
  mode: "development",
  entry: "./src/main/main.ts",
  target: "electron-main",
  resolve: {
    alias: {
      ["@"]: path.resolve(__dirname, "src")
    },
    extensions: [".ts", ".js"]
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        include: /src/,
        exclude: /node_modules/,
        use: [{ loader: "ts-loader" }]
      },
      {
        test: /\.s[ac]ss$/i,
        use: ["style-loader", "css-loader", "sass-loader"]
      },
      {
        test: /\.node$/,
        loader: "node-loader",
      },
    ]
  },
  node: {
    __dirname: false,
    __filename: false
  },
  output: {
    path: __dirname + "/dist",
    filename: "main.js"
  }
};

export default config;
