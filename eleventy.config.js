export default function (config) {
  config.addPassthroughCopy({ "src/assets": "assets" });
  config.addPassthroughCopy({ "src/wp-content/uploads": "wp-content/uploads" });

  return { dir: { input: "src" } };
}
