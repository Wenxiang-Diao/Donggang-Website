import type { MarkdownInstance } from "astro";
type Article = MarkdownInstance<{ title: string; date: string }>;
const files = import.meta.glob<Article>("./news/*.md", {
  eager: true,
});
export const news = Object.entries(files)
  .map(([file, article]) => {
    const slug = file.split("/").pop()!.slice(0, -3);
    const { title, date } = article.frontmatter;
    if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(date))
      throw Error("请检查新闻标题和日期 " + file);
    return { slug, title, date, Content: article.Content };
  })
  .sort((a, b) => b.date.localeCompare(a.date));
