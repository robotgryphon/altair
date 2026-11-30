import { GraphQLDefaultInput, GraphQLInputType, valueFromAST } from 'graphql';

/**
 * Resolves the default value (as a JS value) of an argument or input field.
 *
 * graphql-js >=17 stores defaults in `default` (either a runtime `value` or a
 * `literal` AST node), and `defaultValue` is only populated for legacy definitions.
 */
export const getDefaultValue = (
  def: { default?: GraphQLDefaultInput; defaultValue?: unknown },
  type: GraphQLInputType
): unknown => {
  const defaultInput = def.default;
  if (defaultInput) {
    if (defaultInput.literal) {
      return valueFromAST(defaultInput.literal, type);
    }
    return defaultInput.value;
  }
  return def.defaultValue;
};
