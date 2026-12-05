import fs from 'fs';
import path from 'path';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import fontAwesomePlugin from "@11ty/font-awesome";

const tailwindImports = 'src/_includes/styles/tailwind.css';
const outputDir = '_site';

export default async function(eleventyConfig) {
    eleventyConfig.setInputDirectory("src");
    eleventyConfig.addPassthroughCopy("src/demos/**/*.js");
    
    const assets = {};
    eleventyConfig.on('eleventy.before', async () => {
		const source = fs.readFileSync(tailwindImports, 'utf8');

		const { css } = await postcss([
			tailwindcss()
		]).process(source, { from: tailwindImports });

		const filename = `main.css`;

		fs.mkdirSync(outputDir, { recursive: true });
		fs.writeFileSync(path.join(outputDir, filename), css);

		assets.css = `/${filename}`;
	});

    eleventyConfig.addGlobalData('assets', () => assets);

    eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
		// output image formats
		formats: ["webp", "gif"],
		// output image widths
		widths: [320, 640, 960, 1920],
		// optional, attributes assigned on <img> nodes override these values
		htmlOptions: {
			imgAttributes: {
				loading: "lazy",
				decoding: "async",
			},
			pictureAttributes: {}
		},
    });
    
    eleventyConfig.addPlugin(fontAwesomePlugin);

    eleventyConfig.addCollection("posts", (collectionApi) => {
        return collectionApi.getFilteredByGlob("src/posts/**/*.md");
    });

    eleventyConfig.addCollection("postTags", (collectionApi) => {
        const posts = collectionApi.getFilteredByGlob("src/posts/**/*.md");
        return [...new Set(posts.flatMap((post) => post.data.tags ?? []))].sort();
    });
};
