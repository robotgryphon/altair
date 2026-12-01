import { docsReducer, getInitialState } from './docs.reducer';
import * as docs from './docs.action';

describe('docsReducer', () => {
  it('stores the introspection error with the attempted urls', () => {
    const state = docsReducer(
      getInitialState(),
      new docs.SetDocsErrorAction('w1', {
        message: 'boom',
        urls: ['https://example.com/graphql'],
      })
    );
    expect(state.introspectionError?.message).toBe('boom');
    expect(state.introspectionError?.urls).toEqual(['https://example.com/graphql']);
  });

  it('clears the error when loading starts or when set without a payload', () => {
    const errored = docsReducer(
      getInitialState(),
      new docs.SetDocsErrorAction('w1', { message: 'boom', urls: [] })
    );
    expect(
      docsReducer(errored, new docs.StartLoadingDocsAction('w1')).introspectionError
    ).toBeUndefined();
    expect(
      docsReducer(errored, new docs.SetDocsErrorAction('w1')).introspectionError
    ).toBeUndefined();
  });
});
