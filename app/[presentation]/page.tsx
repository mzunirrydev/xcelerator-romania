import { Presentation } from "@/components/Presentation";
import type { PresentationProps } from "@/interfaces/presentation";
import { getPageBySlug } from "@/services/presentations";
import { notFound } from "next/navigation";

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ presentation: string }>;
}) {
  const { presentation } = await params;
  console.log("slug: ", presentation);

  const page = (await getPageBySlug(
    `presentations/${presentation}`
  )) as PresentationProps;

  console.log("page: ", page);

  if (!page) {
    notFound();
  }

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-600">
            No se pudo cargar la configuración de la página &ldquo;
            {presentation}
            &rdquo;.
          </p>
        </div>
      </div>
    );
  }

  return <Presentation />;

  // return <PageRenderer {...page} />;
}
