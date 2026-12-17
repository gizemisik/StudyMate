const appJson = require("./app.json");

module.exports = () => {
  const expo = JSON.parse(JSON.stringify(appJson.expo));
  expo.experiments = {
    ...expo.experiments,
    reactCompiler: false,
  };
  expo.web = {
    ...expo.web,
    output: process.env.NODE_ENV === "production" ? "static" : "single",
  };
  return expo;
};
