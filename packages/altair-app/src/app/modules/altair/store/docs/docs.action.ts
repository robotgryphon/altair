import { Action as NGRXAction } from '@ngrx/store';
import {
  DocsIntrospectionError,
  DocView,
} from 'altair-graphql-core/build/types/state/docs.interfaces';

export const TOGGLE_DOCS_VIEW = 'TOGGLE_DOCS_VIEW';
export const START_LOADING_DOCS = 'START_LOADING_DOCS';
export const STOP_LOADING_DOCS = 'STOP_LOADING_DOCS';
export const SET_DOC_VIEW = 'SET_DOC_VIEW';
export const SET_DOCS_ERROR = 'SET_DOCS_ERROR';

export class ToggleDocsViewAction implements NGRXAction {
  readonly type = TOGGLE_DOCS_VIEW;

  constructor(public windowId: string) {}
}
export class StartLoadingDocsAction implements NGRXAction {
  readonly type = START_LOADING_DOCS;

  constructor(public windowId: string) {}
}
export class StopLoadingDocsAction implements NGRXAction {
  readonly type = STOP_LOADING_DOCS;

  constructor(public windowId: string) {}
}
export class SetDocViewAction implements NGRXAction {
  readonly type = SET_DOC_VIEW;

  constructor(
    public windowId: string,
    public payload: { docView: DocView }
  ) {}
}

export class SetDocsErrorAction implements NGRXAction {
  readonly type = SET_DOCS_ERROR;

  constructor(
    public windowId: string,
    public payload?: Omit<DocsIntrospectionError, 'at'>
  ) {}
}

export type Action =
  | ToggleDocsViewAction
  | StartLoadingDocsAction
  | StopLoadingDocsAction
  | SetDocViewAction
  | SetDocsErrorAction;
