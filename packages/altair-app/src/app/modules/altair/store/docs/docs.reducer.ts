import { DocsState } from 'altair-graphql-core/build/types/state/docs.interfaces';
import * as docs from '../../store/docs/docs.action';
import { AllActions } from '../action';

export const getInitialState = (): DocsState => {
  return {
    showDocs: false,
    isLoading: false,
    docView: {
      view: 'root',
    },
  };
};

export function docsReducer(
  state = getInitialState(),
  action: AllActions
): DocsState {
  switch (action.type) {
    case docs.TOGGLE_DOCS_VIEW:
      return Object.assign({}, state, { showDocs: !state.showDocs });
    case docs.START_LOADING_DOCS:
      return Object.assign({}, state, {
        isLoading: true,
        introspectionError: undefined,
      });
    case docs.STOP_LOADING_DOCS:
      return Object.assign({}, state, { isLoading: false });
    case docs.SET_DOC_VIEW:
      return { ...state, docView: action.payload.docView };
    case docs.SET_DOCS_ERROR:
      return {
        ...state,
        introspectionError: action.payload
          ? { ...action.payload, at: Date.now() }
          : undefined,
      };
    default:
      return state;
  }
}
