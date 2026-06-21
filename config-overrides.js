const path = require("path");
module.exports = function override(config) {
  config.resolve.fallback = {
    ...config.resolve.fallback,
  };

  config.resolve.alias = {
    ...(config.resolve.alias || {}),
    react: path.resolve(__dirname, "node_modules/react"),
    "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
    formik: path.resolve("./node_modules/formik"),
  };
  // Allow imports from outside src
  config.resolve.plugins = config.resolve.plugins.filter(
    (plugin) => plugin.constructor.name !== "ModuleScopePlugin"
  );

  return config;
};
