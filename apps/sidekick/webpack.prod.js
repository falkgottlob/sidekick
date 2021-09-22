const nrwlConfig = require("@nrwl/react/plugins/webpack.js");

module.exports = (config, _context) => {
  nrwlConfig(config);

  const scssConfigIndex = config.module.rules.findIndex(config =>
    ".scss".match(config.test)
  );
  config.module.rules.splice(scssConfigIndex, 1);

  return {
    ...config,
    module: {
      ...config.module,
      rules: [
        ...config.module.rules,
        {
          test: /\.s[ac]ss$/i,
          use: [
            // Creates `style` nodes from JS strings
            "style-loader",
            // Translates CSS into CommonJS
            "css-loader",
            // Compiles Sass to CSS
            "sass-loader"
          ]
        },
        {
          test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
          use: [
            {
              loader: "file-loader",
              options: {
                name: "[name].[ext]",
                outputPath: "fonts/"
              }
            }
          ]
        }
      ]
    }
  };
};
