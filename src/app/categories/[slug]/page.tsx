import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import CategoryPageTemplate from "@/components/categories/CategoryPageTemplate";
import { getCategoryBySlug } from "@/data";
import { getCategoryPageData } from "@/lib/categories";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Unique metadata per category (PRD: unique title + description per page). */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return { title: "Category not found" };
  }

  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const data = category ? getCategoryPageData(category) : undefined;

  if (!data) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <CategoryPageTemplate data={data} />
      <Footer />
    </div>
  );
}
