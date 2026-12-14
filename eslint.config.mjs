import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments';

export default [
	{ ignores: ['node_modules/', 'main.js'] },
	js.configs.recommended,
	...tsPlugin.configs['flat/recommended'],
	{
		files: ['**/*.ts'],
		plugins: {
			'@eslint-community/eslint-comments': eslintComments,
		},
		rules: {
			'@eslint-community/eslint-comments/no-restricted-disable': ['error', 'no-console'],
			'no-console': ['error', { allow: ['warn', 'error', 'debug'] }],
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
			'@typescript-eslint/ban-ts-comment': 'off',
			'no-prototype-builtins': 'off',
			'@typescript-eslint/no-empty-function': 'off',
		},
	},
];
