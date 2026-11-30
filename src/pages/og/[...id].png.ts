import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import satori from "satori";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { createElement } from "react";
import { SocialCard, type Card } from "@/components/SocialCard";
import { SITE } from "@/data/site";

export async function getStaticPaths() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return [
    { params: { id: "home" }, props: { label: "Software engineer", title: SITE.name, description: SITE.description, footer: SITE.location } },
    { params: { id: "blog" }, props: { label: "Writing", title: "The blog", description: `Notes on software engineering and AI by ${SITE.name}.`, footer: SITE.name } },
    ...posts.map(({ id, data }) => ({
      params: { id: `blog/${id}` },
      props: {
        label: "From the blog", title: data.title, description: data.description,
        footer: `${SITE.name}  ·  ${data.publishedAt.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}`,
      },
    })),
  ];
}

const fonts = Promise.all(([400, 600] as const).map(async (weight) => ({
  name: "Geist", weight,
  data: await readFile(new URL(import.meta.resolve(`@fontsource/geist/files/geist-latin-${weight}-normal.woff`))),
})));

export async function GET({ props }: APIContext<Card>) {
  const svg = await satori(createElement(SocialCard, props), { width: 1200, height: 630, fonts: await fonts });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
