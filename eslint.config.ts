import taiga from '@taiga-ui/eslint-plugin-experience-next';

export default [
    {
        ignores: ['eslint.config.ts'],
    },
    ...taiga.configs.recommended,
    {
        files: ['**/*.ts'],
        rules: {
            // Ваши переопределения правил
        },
    },
];
