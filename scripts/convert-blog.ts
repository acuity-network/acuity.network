#!/usr/bin/env bun
/**
 * Converts Zola blog posts (TOML front matter) to Docusaurus format (YAML front matter).
 * Sanitizes HTML to be MDX-compatible.
 * Usage: bun scripts/convert-blog.ts
 */

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const INPUT_DIR = join(import.meta.dir, '../content/blog');
const OUTPUT_DIR = join(import.meta.dir, '../blog');

mkdirSync(OUTPUT_DIR, { recursive: true });

const files = readdirSync(INPUT_DIR).filter(
  (f) => f.endsWith('.md') && f !== '_index.md'
);

function sanitizeHtmlForMdx(html: string): string {
  // Self-close void elements that MDX requires to be self-closed
  // img tags
  html = html.replace(/<img\b([^>]*?)(?<!\/)\s*>/gi, (match, attrs) => {
    // If already self-closing, leave it
    if (match.endsWith('/>')) return match;
    return `<img${attrs} />`;
  });
  // br tags
  html = html.replace(/<br\s*(?!\/)>/gi, '<br />');
  // hr tags
  html = html.replace(/<hr\s*(?!\/)>/gi, '<hr />');
  // input tags
  html = html.replace(/<input\b([^>]*?)(?<!\/)\s*>/gi, '<input$1 />');

  // Remove <picture> and </picture> wrapper tags (keep inner img)
  html = html.replace(/<picture[^>]*>/gi, '');
  html = html.replace(/<\/picture>/gi, '');

  // Remove <figure> and </figure> wrapper tags
  html = html.replace(/<figure[^>]*>/gi, '');
  html = html.replace(/<\/figure>/gi, '');

  // Remove <figcaption> tags and their content
  html = html.replace(/<figcaption[^>]*>[\s\S]*?<\/figcaption>/gi, '');

  // Fix <p> that contains <ul>/<ol>/<li> - these are block level elements that can't be in <p>
  // Replace the entire raw HTML block with cleaned markdown-friendly version
  // Instead: strip all raw HTML block wrappers from <p>...</p> that contain block-level elements
  // and just output the inner content
  html = stripBlockHtmlWrappers(html);

  // Remove <div> wrappers that contain iframes/block elements
  html = html.replace(/<div[^>]*>/gi, '');
  html = html.replace(/<\/div>/gi, '');

  // router-link to plain links (already done in main script but belt+suspenders)
  html = html.replace(/<router-link\s+to="([^"]+)">(.*?)<\/router-link>/g, '[$2]($1)');

  return html;
}

function stripBlockHtmlWrappers(content: string): string {
  // Pattern: <p>...<ul>...</ul>...</p> - remove the outer <p></p>
  // Also handles <p>...<ol>...</ol>...</p>
  // This replaces such patterns by just keeping the inner content

  // First, let's handle lines that are just raw HTML tags that wrap content
  // We'll do a more aggressive approach: strip opening/closing <p> tags that are on their own lines
  // when they wrap block-level content

  // Replace standalone <p> tags on their own lines when they contain block elements
  // by just removing the <p> and </p> and keeping everything else
  const blockElems = ['ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre'];

  for (const elem of blockElems) {
    // Fix unclosed <p> wrapping block elements: <p>text<ul>...</ul></p> -> text\n\n<ul>...</ul>
    const regex = new RegExp(`<p>([\\s\\S]*?)<${elem}([\\s\\S]*?)`, 'gi');
    content = content.replace(regex, (match, before, rest) => {
      // Only strip if we're not inside another block element
      return before.trim() ? `${before.trim()}\n\n<${elem}${rest}` : `<${elem}${rest}`;
    });
  }

  // Remove lone unclosed <p> tags at start of block HTML sections
  // These are typically: <p>\n  <ul>
  content = content.replace(/<p>\s*\n(\s*<(?:ul|ol|li|h[1-6]|blockquote))/gi, '\n$1');

  // Remove lone </p> tags after block elements
  content = content.replace(/((?:<\/ul>|<\/ol>|<\/li>|<\/h[1-6]>|<\/blockquote>)\s*)\n\s*<\/p>/gi, '$1');

  return content;
}

for (const file of files) {
  const inputPath = join(INPUT_DIR, file);
  const content = readFileSync(inputPath, 'utf-8');

  // Extract TOML front matter between +++ delimiters
  const frontMatterMatch = content.match(/^\+\+\+\n([\s\S]*?)\n\+\+\+\n?([\s\S]*)$/);
  if (!frontMatterMatch) {
    console.warn(`Skipping ${file}: no TOML front matter found`);
    continue;
  }

  const tomlFront = frontMatterMatch[1] ?? '';
  let body = frontMatterMatch[2] ?? '';

  // Parse key fields from TOML
  const titleMatch = tomlFront.match(/^title\s*=\s*"(.*?)"\s*$/m);
  const dateMatch = tomlFront.match(/^date\s*=\s*(\S+)/m);
  const descriptionMatch = tomlFront.match(/^description\s*=\s*'(.*?)'\s*$/ms) ??
    tomlFront.match(/^description\s*=\s*"(.*?)"\s*$/ms);
  const draftMatch = tomlFront.match(/^draft\s*=\s*(true|false)/m);

  const title = titleMatch ? titleMatch[1] : file.replace('.md', '');
  const date = dateMatch ? dateMatch[1].replace(/T.*$/, '') : '2020-01-01';
  const description = descriptionMatch ? descriptionMatch[1] : '';
  const isDraft = draftMatch ? draftMatch[1] === 'true' : false;

  if (isDraft) {
    console.log(`Skipping draft: ${file}`);
    continue;
  }

  // Fix image paths: /blog/ -> /img/blog/
  body = body.replace(/src="\/blog\//g, 'src="/img/blog/');
  body = body.replace(/src='\/blog\//g, "src='/img/blog/");

  // Fix screenshot paths
  body = body.replace(/src="\/screenshots\//g, 'src="/img/screenshots/');
  body = body.replace(/src='\/screenshots\//g, "src='/img/screenshots/");

  // Remove <router-link> tags (Vue-specific), replace with plain links
  body = body.replace(/<router-link\s+to="([^"]+)">(.*?)<\/router-link>/g, '[$2]($1)');

  // Sanitize HTML for MDX compatibility
  body = sanitizeHtmlForMdx(body);

  // Build Docusaurus YAML front matter
  const titleEscaped = title.replace(/"/g, '\\"');
  let yamlFront = `---\ntitle: "${titleEscaped}"\ndate: ${date}\nauthors: [jonathan-brown]\n`;
  if (description && description.length > 0) {
    const descEscaped = description.replace(/"/g, '\\"').substring(0, 200);
    yamlFront += `description: "${descEscaped}"\n`;
  }
  yamlFront += `---\n`;

  const outputContent = yamlFront + '\n' + body.trimStart();

  const outputPath = join(OUTPUT_DIR, file);
  writeFileSync(outputPath, outputContent);
  console.log(`Converted: ${file}`);
}

console.log(`\nDone! Converted ${files.length} blog posts.`);
