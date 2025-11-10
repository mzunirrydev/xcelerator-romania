/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentRenderer } from "./ComponentRenderer";
import type { PresentationProps } from "@/interfaces/presentation";

export const PageRenderer: React.FC<PresentationProps> = (props) => {
  const { presentation_modules } = props;

  return (
    <main>
      {presentation_modules.map((presentation) => {
        return (
          <ComponentRenderer
            key={presentation.documentId}
            component={presentation.component}
            module={presentation.module}
          />
        );
      })}
    </main>
  );
};
