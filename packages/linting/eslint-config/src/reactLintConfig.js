import { fixupPluginRules } from '@eslint/compat';
import prettierConfig from 'eslint-config-prettier';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import prettierPlugin from 'eslint-plugin-prettier';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import globals from 'globals';
import jsLintConfig from './jsLintConfig.js';

const reactLintConfig = [
    // Flat config only lints .js, .mjs and .cjs unless an entry names other extensions
    { files: ['**/*.jsx'] },
    ...jsLintConfig,
    {
        plugins: {
            react: fixupPluginRules(reactPlugin),
            'react-hooks': reactHooksPlugin,
            'jsx-a11y': jsxA11yPlugin,
            prettier: prettierPlugin,
        },
        languageOptions: {
            ecmaVersion: 2023,
            sourceType: 'module',
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
                requireConfigFile: false,
            },
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            ...reactPlugin.configs.flat.recommended.rules,
            ...reactHooksPlugin.configs['recommended-latest'].rules,
            'react-hooks/rules-of-hooks': 2,
            'react-hooks/exhaustive-deps': 2,
            ...jsxA11yPlugin.flatConfigs.recommended.rules,
            ...prettierConfig.rules,
            'no-restricted-syntax': [
                2,
                {
                    selector:
                        'JSXAttribute > JSXExpressionContainer > :matches(ArrowFunctionExpression, FunctionExpression)',
                    message:
                        'Define the handler in the component body and pass it by name.',
                },
            ],
            'class-methods-use-this': [
                2,
                {
                    enforceForClassFields: false,
                    exceptMethods: [
                        'componentDidCatch',
                        'componentDidMount',
                        'componentWillUnmount',
                        'componentDidUpdate',
                        'componentWillReact',
                        'componentWillReceiveProps',
                        'componentWillUpdate',
                        'render',
                        'shouldComponentUpdate',
                    ],
                },
            ],
            'import-x/order': [
                2,
                {
                    groups: [
                        'external',
                        'builtin',
                        'internal',
                        ['sibling', 'parent', 'index'],
                        'object',
                    ],
                    pathGroups: [
                        {
                            group: 'external',
                            pattern: 'react',
                            position: 'before',
                        },
                        {
                            group: 'external',
                            pattern: 'classnames',
                            position: 'before',
                        },
                        {
                            group: 'external',
                            pattern: '@driponfleek/**',
                            position: 'before',
                        },
                        {
                            group: 'external',
                            pattern: '@*/**',
                            patternOptions: { partial: true },
                            position: 'before',
                        },
                        {
                            group: 'external',
                            pattern: '*',
                            position: 'before',
                        },
                        // Relative imports are matched by file name (matchBase), so the depth of the path doesn't matter.
                        // Anything that matches none of these sits between Constants and Styles.
                        // Styles
                        {
                            group: 'index',
                            pattern: '*.{scss,css}',
                            patternOptions: { matchBase: true },
                            position: 'after',
                        },
                        // Components
                        {
                            group: 'index',
                            pattern: '[A-Z]*',
                            patternOptions: { matchBase: true },
                            position: 'before',
                        },
                        // Hooks
                        {
                            group: 'index',
                            pattern: 'use[A-Z]*',
                            patternOptions: { matchBase: true },
                            position: 'before',
                        },
                        // State
                        {
                            group: 'index',
                            pattern: '*{Reducer,InitialState}',
                            patternOptions: { matchBase: true },
                            position: 'before',
                        },
                        // Utils
                        {
                            group: 'index',
                            pattern: '*{Util,Utils}',
                            patternOptions: { matchBase: true },
                            position: 'before',
                        },
                        // Constants
                        {
                            group: 'index',
                            pattern: '*Const',
                            patternOptions: { matchBase: true },
                            position: 'before',
                        },
                    ],
                    pathGroupsExcludedImportTypes: ['react'],
                    warnOnUnassignedImports: true,
                },
            ],
            'jsx-a11y/anchor-is-valid': [
                2,
                {
                    components: ['Link'],
                    specialLink: ['to'],
                },
            ],
            'jsx-a11y/label-has-associated-control': 2,
            'react/boolean-prop-naming': [
                2,
                {
                    rule: '^(is|has|should|can|will)[A-Z]([A-Za-z0-9]?)+',
                    message:
                        'Booleans should start with either is, has, should, can or will.',
                },
            ],
            'react/button-has-type': 1,
            'react/destructuring-assignment': [
                2,
                'always',
                { ignoreClassFields: true },
            ],
            'react/display-name': 0,
            'react/forbid-elements': [2, { forbid: ['i', 'b'] }],
            'react/function-component-definition': [
                2,
                {
                    namedComponents: 'arrow-function',
                    unnamedComponents: 'arrow-function',
                },
            ],
            'react/jsx-boolean-value': [2, 'never'],
            'react/jsx-closing-bracket-location': 2,
            'react/jsx-closing-tag-location': 2,
            'react/jsx-curly-brace-presence': [2, 'never'],
            'react/jsx-curly-spacing': [2, { when: 'never' }],
            'react/jsx-equals-spacing': [2, 'never'],
            'react/jsx-filename-extension': [2, { extensions: ['.jsx'] }],
            'react/jsx-fragments': 0,
            'react/jsx-handler-names': 2,
            'react/jsx-no-bind': [
                2,
                {
                    allowArrowFunctions: true,
                    allowFunctions: true,
                    allowBind: false,
                },
            ],
            'react/jsx-no-script-url': 2,
            'react/jsx-no-target-blank': 0,
            'react/jsx-no-useless-fragment': 2,
            'react/jsx-pascal-case': 2,
            'react/jsx-props-no-spreading': 0,
            'react/jsx-props-no-multi-spaces': 2,
            'react/jsx-wrap-multilines': 2,
            'react/no-access-state-in-setstate': 2,
            'react/no-adjacent-inline-elements': 0,
            'react/no-array-index-key': 2,
            'react/no-did-mount-set-state': 2,
            'react/no-did-update-set-state': 2,
            'react/no-multi-comp': 2,
            'react/no-namespace': 2,
            'react/no-redundant-should-component-update': 2,
            'react/no-this-in-sfc': 2,
            'react/no-typos': 2,
            'react/no-unstable-nested-components': 2,
            'react/no-unsafe': 2,
            'react/no-unused-class-component-methods': 2,
            'react/no-unused-state': 2,
            'react/prop-types': 0,
            'no-unused-vars': [2, { ignoreRestSiblings: true }],
            'react/no-will-update-set-state': 2,
            'react/prefer-es6-class': [2, 'always'],
            'react/prefer-stateless-function': 2,
            'react/react-in-jsx-scope': 0,
            'react/require-default-props': 0,
            'react/self-closing-comp': 2,
            'react/sort-comp': [
                2,
                {
                    order: [
                        'defaultProps',
                        'static-methods',
                        'static-variables',
                        'constructor',
                        'state',
                        'componentDidCatch',
                        'componentWillReceiveProps',
                        'shouldComponentUpdate',
                        'componentWillUpdate',
                        'componentWillReact',
                        'render',
                        'componentDidUpdate',
                        'componentDidMount',
                        'componentWillUnmount',
                        '/^render.+$/',
                        '/^handle.+$/',
                        '/^get.+$/',
                        '/^fetch.+$/',
                        'everything-else',
                    ],
                },
            ],
            'react/state-in-constructor': 0,
            'react/static-property-placement': [2, 'static public field'],
            'react/void-dom-elements-no-children': 2,
        },
        settings: {
            'import-x/resolver': {
                node: {
                    extensions: ['.js', '.jsx'],
                },
            },
            react: {
                version: 'detect',
            },
        },
    },
];

export default reactLintConfig;
