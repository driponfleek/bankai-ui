import { createContext } from 'react';

/**
 * Shares the Theme Builder's state and dispatch with every step, so they
 * don't have to be passed down through props.
 * @type {React.Context<{ state: Object, dispatch: Function, resetBuilder: Function } | undefined>}
 */
const ThemeBuilderContext = createContext(undefined);

export default ThemeBuilderContext;
