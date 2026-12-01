export interface TypeDocView {
  view: 'type';
  name: string;
}
export interface FieldDocView {
  view: 'field';
  name: string;
  parentType: string;
}
export interface DirectiveDocView {
  view: 'directive';
  name: string;
}
export interface RootDocView {
  view: 'root';
}
export interface SearchDocView {
  view: 'search';
}

export type DocView =
  | TypeDocView
  | FieldDocView
  | DirectiveDocView
  | RootDocView
  | SearchDocView;

export interface DocsIntrospectionError {
  message: string;
  /** URLs that were attempted when loading the schema */
  urls: string[];
  at: number;
}

export interface DocsState {
  showDocs: boolean;
  isLoading: boolean;
  introspectionError?: DocsIntrospectionError;
  docView: DocView;
}
