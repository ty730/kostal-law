import js from '@eslint/js';
import tseslint, { ConfigArray } from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactRefresh from 'eslint-plugin-react-refresh';
import { version } from 'react';

const tseslintConfig: ConfigArray = tseslint.config(
    {
        extends: [
            js.configs.recommended,
            ...tseslint.configs.recommended,
            react.configs.flat.recommended,
            react.configs.flat['jsx-runtime']
        ],
        files: ['**/*.{ts,tsx}'],
        plugins: {
            react: react,
            'react-refresh': reactRefresh
        },
        rules: {
            ...react.configs.all.rules,
            'react/jsx-max-depth': [2, { max: 2}],
            'react/jsx-one-expression-per-line': [2, { allow: 'single-child' }],
            'react/jsx-max-props-per-line': [2, { when: 'multiline' }],
            'react/jsx-filename-extension': [2, { extensions: ['.tsx'] }],
            'react/jsx-indent': [2, 2, { checkAttributes: true, indentLogicalExpressions: true}],
            'react/jsx-indent-props': [2, 2]
        },
        settings: {
            react: {
                version: 'detect',
                defaultVersion: '19.0.0'
            }
        }
    }
);

export default tseslintConfig;