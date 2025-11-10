import { PageRenderer } from "@/components/PageRender";
import type { PresentationProps } from "@/interfaces/presentation";
import { getPageBySlug } from "@/services/presentations";
import { notFound } from "next/navigation";

export default async function DynamicModule({
  params,
}: {
  params: Promise<{ presentation: string; module: string }>;
}) {
  const { presentation, module } = await params;

  // ! No se tiene que buscar el modulo dentro presentation_modules porque renderizara todo,
  // ! tiene que ser de manera individual
  // ! por ejemplo, 'presentations/default-presentation/module/hub'
  const page = (await getPageBySlug(
    `presentations/${presentation}`
  )) as PresentationProps;

  const _module = page.presentation_modules.find(
    (presentation) => presentation.module.slug === module
  );

  if (!page && !_module) {
    notFound();
  }

  if (!_module) {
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

  return <PageRenderer {...page} />;
}
