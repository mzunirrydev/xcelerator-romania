export interface PresentationProps {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: null;
  locale: null;
  presentation_modules: PresentationModule[];
  template: Template;
}

export interface PresentationModule {
  id: number;
  documentId: string;
  order: number;
  customContent: null;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: null;
  locale: null;
  module: Template;
  component: Template;
}

export interface Template {
  id: number;
  documentId: string;
  name: string;
  type?: string;
  schema?: null;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: null;
  locale: null;
  defaultContent?: null;
  description?: string;
  successCases?: string[];
  slug?: string;
}
