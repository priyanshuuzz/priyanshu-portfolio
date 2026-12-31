import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import sharp from "sharp";
import App from "./App";

import { getPage, origin, profile, projects, projectPath, repo, skills, questions, type Project } from "./portfolio";

const base = new URL(origin);
if (!["https:", "http:"].includes(base.protocol) || base.origin !== origin) {
  throw new Error("VITE_SITE_URL must be a public origin without a path.");
}
const pages = ["/", ...projects.map(projectPath), "/resume/"].map(getPage);
const template = await readFile("dist/index.html", "utf8");
const person = {
  "@type": "Person", "@id": origin + "/#person", url: origin + "/",
  name: profile.name, jobTitle: profile.role, email: profile.email,
  sameAs: [profile.github, profile.linkedin],
  homeLocation: { "@type": "Place", name: profile.location },
  knowsAbout: skills.map(([area]) => area),
};
const asCode = (item:Project) => ({
  "@type": "SoftwareSourceCode", "@id": origin + projectPath(item) + "#code",
  name: item.title, description: item.summary, url: origin + projectPath(item),
  codeRepository: repo(item), author: { "@id": person["@id"] },
  keywords: item.stack, image: origin + "/share/" + item.slug + ".png",
});

export function Head({ page }: { page:ReturnType<typeof getPage> }) {
  if (page.missing) return <><title>{page.title}</title><meta name="robots" content="noindex" /></>;
  const image = origin + "/share/" + (page.project?.slug ?? "portfolio") + ".png";
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": origin + "/#site", url: origin + "/", name: "Priyanshu Ojha", inLanguage: "en" },
      person,
      {
        "@type": page.home ? "ProfilePage" : "WebPage", "@id":page.url + "#page",
        name:page.title, url:page.url, description:page.description, inLanguage: "en",
        isPartOf: { "@id": origin + "/#site" },
        mainEntity: { "@id": page.project ? asCode(page.project)["@id"] : person["@id"] },
        ...(page.home && { mentions: projects.map(p => ({ "@id":asCode(p)["@id"] })) }),
      },
      ...(page.home ? [{
        "@type": "FAQPage", "@id": origin + "/#questions",
        mainEntity: questions.map(([name,text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      }] : []),
      ...(page.home ? projects.map(asCode) : page.project ? [asCode(page.project)] : []),
    ],
  };
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={page.url} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:type" content={page.home ? "profile" : "website"} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={page.url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={page.project ? page.project.title + " project artwork" : "Priyanshu Ojha, AI and full-stack developer"} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      {page.home && <>
        <link rel="preload" href="/passport.webp" as="image" media="(min-width: 761px)" />
        <link rel="preload" href="/passport-mobile.webp" as="image" media="(max-width: 760px)" />
        <link rel="preload" href="/canopy0.webp" as="image" {...{fetchpriority:"high"}} />
      </>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}} />
    </>
  );
}

async function generate() {
  for (const page of [...pages, getPage("/404.html")]) {
    const content = renderToString(<App pathname={page.path} />);
    const meta = renderToStaticMarkup(<Head page={page} />);
    const html = template.replace(/<title>.*?<\/title>/, () => meta)
      .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>');
    const dir = page.missing ? "dist" : join("dist",page.path);
    await mkdir(dir, {recursive:true});
    await writeFile(join(dir,page.missing ? "404.html" : "index.html"),html);
  }
  await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + origin + "/sitemap.xml\n");
  await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map(page => "  <url><loc>" + page.url + "</loc></url>").join("\n") + "\n</urlset>\n");
  await writeFile("dist/llms.txt", [
    "# " + profile.name, "", "> " + pages[0].description, "",
    "## Profile", "", "- [Portfolio](" + origin + "/)", "- [Résumé](" + origin + "/resume/)",
    "- [GitHub](" + profile.github + ")", "- [LinkedIn](" + profile.linkedin + ")", "",
    "## Projects", "", ...projects.map(p => "- [" + p.title + "](" + origin + projectPath(p) + ") — " + p.summary + " [Source](" + repo(p) + ")"),
    "", "## Availability", "", questions[0][1], "", "Contact " + profile.email, "",
  ].join("\n"));

  await mkdir("dist/share", {recursive:true});
  for (const item of projects) {
    const title = renderToStaticMarkup(
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
        <g fontFamily="Georgia" fill="#294921">
          <text x="55" y="218" fontSize="32">{profile.name}</text>
          <text x="52" y="320" fontSize={item.title.length > 12 ? 58 : 78} letterSpacing="-3">{item.title}</text>
          <text x="55" y="400" fontSize="32">{item.category}</text>
        </g>
      </svg>);
    const model = await sharp("public/" + item.slug + ".webp").resize(620).png().toBuffer();
    await sharp({create:{width:1200,height:630,channels:3,background:"#faf6e9"}})
      .composite([{input:model,top:104,left:551},{input:Buffer.from(title)}])
      .png().toFile("dist/share/" + item.slug + ".png");
  }
  const label = renderToStaticMarkup(
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <g fontFamily="Georgia" fill="#294921">
        <text x="76" y="264" fontSize="104" fontWeight="bold" letterSpacing="-6">Priyanshu</text>
        <text x="76" y="372" fontSize="104" fontWeight="bold" letterSpacing="-6">Ojha<tspan fill="#d33d1c">.</tspan></text>
        <text x="80" y="466" fontSize="36">{profile.role}</text>
      </g>
    </svg>);
  const print = await sharp("public/passport.webp").resize(435).rotate(-8,{background:"#00000000"}).png().toBuffer();
  await sharp({create:{width:1200,height:630,channels:3,background:"#f9f5eb"}})
    .composite([{input:print,top:14,left:625}, {input:Buffer.from(label),top:0,left:0}])
    .png().toFile("dist/share/portfolio.png");
  console.log("Rendered", pages.length, "indexable pages, 404, social cards, robots.txt, sitemap.xml and llms.txt");
}
generate().catch(err => { console.error(err); process.exitCode = 1; });
