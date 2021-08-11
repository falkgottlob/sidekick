import * as path from "path";
import webpack from "webpack";
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

const HtmlWebpackPlugin = require("html-webpack-plugin");

const config = {
  mode: "development",
  entry: "./src/renderer/renderer.tsx",
  target: "web",
  devtool: "source-map",
  devServer: {
    contentBase: path.join(__dirname, "dist/renderer.js"),
    compress: true,
    port: 9000
  },
  resolve: {
    alias: {
      ["@uikit"]: path.resolve(__dirname, "src/renderer/uikit"),
      ["@"]: path.resolve(__dirname, "src")
    },
    extensions: [".tsx", ".ts", ".js"],
    fallback: {
      fs: false,
      path: require.resolve("path-browserify") //if you want to use this module also don't forget npm i crypto-browserify
    }
  },
  module: {
    rules: [
      {
        test: /\.ts(x?)$/,
        include: /src/,
        exclude: /node_modules/,
        use: [{ loader: "ts-loader" }]
      },
      {
        test: /\.s[ac]ss$/i,
        exclude: /node_modules/,
        use: ["style-loader", "css-loader", "sass-loader"]
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: "asset/resource"
      }
    ]
  },
  output: {
    path: __dirname + "/dist",
    filename: "renderer.js"
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      filename: "./index.html"
    }),
    new webpack.DefinePlugin({
      "process.env": JSON.stringify(process.env)
    })
  ]
};

export default config;
