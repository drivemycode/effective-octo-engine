import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/content/portfolio";
import { resolveVideo } from "@/lib/youtube";
import { VideoGallery } from "@/components/video-gallery";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  return { title: category.name, description: category.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const videos = (await Promise.all(category.videos.map((video) => resolveVideo(video))))
    .filter((video) => video !== null);

  return (
    <main id="main" className="gallery-page">
      <section className="gallery-intro" aria-labelledby="gallery-title">
        <div><h1 id="gallery-title">{category.name}<em>.</em></h1></div>
      </section>
      <section className="gallery-content" aria-label={`${category.name} projects`}>
        <VideoGallery videos={videos} />
      </section>
    </main>
  );
}
