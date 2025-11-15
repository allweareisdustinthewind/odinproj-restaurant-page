const commonConfig = require("./webpack.common.config");
const {merge} = require("webpack-merge");

module.exports = merge (commonConfig, {
    mode: "development",
    devtool: "eval-source-map",
    devServer: {
        watchFiles: ["./src/template.html", "./src/index.js", ".src/styles.css"],
    },
});
