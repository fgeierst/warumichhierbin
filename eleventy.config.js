import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPassthroughCopy({ "src/assets": "assets" });
  config.addPassthroughCopy({ "src/wp-content/uploads": "wp-content/uploads" });
  config.addPassthroughCopy({
    "node_modules/lite-youtube-embed/src/lite-yt-embed.css": "assets/lite-yt-embed.css",
    "node_modules/lite-youtube-embed/src/lite-yt-embed.js": "assets/lite-yt-embed.js",
  });

  return { dir: { input: "src" } };
}
