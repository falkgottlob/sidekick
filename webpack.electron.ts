import webpack, { Configuration } from "webpack";
import CopyPlugin from "copy-webpack-plugin";
import dotenv from "dotenv";

import * as path from "path";
dotenv.config({ path: "./.env" });

const config: Configuration[] = [
  {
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
          exclude: ["/src/preload/", /node_modules/],
          use: [{ loader: "ts-loader" }]
        },
        {
          test: /\.s[ac]ss$/i,
          use: ["style-loader", "css-loader", "sass-loader"]
        },
        {
          test: /\.node$/,
          loader: "node-loader"
        }
      ]
    },
    plugins: [
      new CopyPlugin({
        patterns: [
          {
            from: "src/assets",
            to: "assets"
          }
        ]
        // Something's wrong with the Webpack types
      }) as any,
      new webpack.DefinePlugin({
        "process.env": JSON.stringify(process.env)
      })
    ],
    node: {
      __dirname: false,
      __filename: false
    },
    output: {
      path: __dirname + "/dist",
      filename: "main.js"
    }
  },
  {
    mode: "development",
    entry: {
      "preload-window": "./src/preload/preload-window.ts",
      "preload-view": "./src/preload/preload-view.ts"
    },
    target: "electron-preload",
    module: {
      rules: [
        {
          test: /\.ts$/,
          use: [{ loader: "ts-loader" }]
        }
      ]
    },
    output: {
      path: path.join(__dirname, "dist"),
      filename: "[name].js"
    }
  }
];

export default config;
