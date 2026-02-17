module.exports = {
	overrides: [
		{
			files: ['**/*.ts'],
			parser: '@typescript-eslint/parser',
			plugins: ['@typescript-eslint'],
			parserOptions: {
				ecmaVersion: 2020,
				sourceType: 'module',
			},
			extends: ['plugin:@typescript-eslint/recommended'],
			rules: {
				'@typescript-eslint/no-explicit-any': 'warn', // TODO: We really should ERROR on this
			},
		},
		{
			files: ['**/*.js'],
			parserOptions: {
				ecmaVersion: 2020,
				sourceType: 'module',
			},
		},
	],
};