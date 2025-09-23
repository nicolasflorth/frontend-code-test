const path = require("path");

module.exports = {
  reactStrictMode: true,
  images: {
    domains: ["i.ibb.co"],
  },
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
};
