import React from "react";
import { getComponent } from "./ComponentMap";
import type { Template } from "@/interfaces/presentation";

export interface ComponentRendererProps {
  component: Template;
  module: Template;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({
  component,
}) => {
  const componentName = component.name;

  const Component = getComponent(componentName);

  if (!Component) {
    return (
      <div className="p-4 border border-red-300 bg-red-50 rounded-lg">
        <p className="text-red-600 text-sm">
          ⚠️ Component &ldquo;{componentName}&rdquo; not found
        </p>
        {/* <pre className="text-xs text-gray-600 mt-2">
          {JSON.stringify(props, null, 2)}
        </pre> */}
      </div>
    );
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return <Component {...(component as any)} />;
  } catch (error) {
    console.error(`Error rendering component "${componentName}":`, error);
    return (
      <div className="p-4 border border-red-300 bg-red-50 rounded-lg">
        <p className="text-red-600 text-sm">
          ⚠️ Error rendering &ldquo;{componentName}&rdquo; component
        </p>
        <p className="text-xs text-gray-600 mt-1">
          {error instanceof Error ? error.message : "Unknown error"}
        </p>
      </div>
    );
  }
};
