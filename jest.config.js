/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    // Preset para usar TypeScript con Jest
    preset: 'ts-jest',

    // Entorno de ejecución (node para APIs, jsdom para frontend)
    testEnvironment: 'node',

    // Muestra información detallada de cada test
    verbose: true,

    // Patrón para encontrar archivos de test
    testMatch: ['**/__tests__/**/*.test.ts'],

    // OPCIONAL: Configuración de cobertura de código
    // collectCoverageFrom: [
    //     'src/**/*.ts',
    //     '!src/index.ts',
    //     '!src/**/*.d.ts'
    // ],
    // coverageDirectory: 'coverage',
    // coverageReporters: ['text', 'lcov', 'html'],

    // OPCIONAL: Archivo de configuración inicial para tests
    // setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
}
