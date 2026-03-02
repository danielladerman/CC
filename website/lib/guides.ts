import fs from "fs";
import path from "path";
import matter from "gray-matter";

const guidesDirectory = path.join(process.cwd(), "content", "guides");

export interface GuideFrontmatter {
  title: string;
  slug: string;
  pillar: string;
  tldr: string[];
  video: string;
  relatedGuides: string[];
  date: string;
}

export interface Guide extends GuideFrontmatter {
  content: string;
}

export async function getAllGuides(): Promise<Guide[]> {
  if (!fs.existsSync(guidesDirectory)) return [];

  const files = fs.readdirSync(guidesDirectory).filter((f) => f.endsWith(".mdx"));

  return files.map((filename) => {
    const filePath = path.join(guidesDirectory, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    return {
      ...(data as GuideFrontmatter),
      content,
    };
  });
}

export async function getLatestGuides(count: number): Promise<Guide[]> {
  const guides = await getAllGuides();
  return guides
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  const guides = await getAllGuides();
  return guides.find((g) => g.slug === slug) || null;
}

export async function getGuidesByPillar(pillar: string): Promise<Guide[]> {
  const guides = await getAllGuides();
  return guides
    .filter((g) => g.pillar === pillar)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
