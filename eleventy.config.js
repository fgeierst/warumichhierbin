import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp"],
    sharpWebpOptions: { quality: 78, effort: 6 },
    sharpAvifOptions: { quality: 55, effort: 6 },
  });
  config.addPassthroughCopy({ "src/assets": "assets" });
  config.addPassthroughCopy({ "src/wp-content/uploads": "wp-content/uploads" });
  config.addPassthroughCopy({
    "node_modules/lite-youtube-embed/src/lite-yt-embed.css": "assets/lite-yt-embed.css",
    "node_modules/lite-youtube-embed/src/lite-yt-embed.js": "assets/lite-yt-embed.js",
  });

  return { dir: { input: "src" } };
}
