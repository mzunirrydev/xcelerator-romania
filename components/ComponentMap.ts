// Component imports
import { PrimaryButton } from "./PrimaryButton";

// Component mapping object
export const componentMap = {
  PrimaryButton: PrimaryButton,
} as const;

// Type for available component types
export type ComponentType = keyof typeof componentMap;

// Type guard to check if a type is valid
export const isValidComponentType = (type: string): type is ComponentType => {
  return type in componentMap;
};

// Get component by type
export const getComponent = (type: string) => {
  if (isValidComponentType(type)) {
    return componentMap[type];
  }
  console.warn(`Component type "${type}" not found in component map`);
  return null;
};
