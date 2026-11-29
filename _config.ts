import { lstatSync, readdirSync } from "node:fs";
import lume from "@lumeland/lume";
import date from "@lumeland/plugin-date";
import prism from "@lumeland/plugin-prism";
import search from "@lumeland/plugin-search";
import "prismjs/components/prism-zig.js";

const site = lume({
  src: "./src",
  prettyUrls: false,
});

site.use(date());
site.use(search());
site.use(prism({
  theme: {
    name: "tomorrow",
    cssFile: "/css/main.css",
  },
}));

const imgAssetsDir = "./src/_assets/img";
readdirSync(imgAssetsDir)
  .filter((entry) => lstatSync(`${imgAssetsDir}/${entry}`).isFile())
  .forEach((fileName) => {
    site.add(`_assets/img/${fileName}`, `/img/${fileName}`);
  });

site.add("_assets/favicon.ico");
site.add("_assets/css/main.css", "/css/main.css");

export default site;
