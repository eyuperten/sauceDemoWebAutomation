export const config = {
    runner: 'local' as const,
    specs: ['./src/tests/**/*.spec.ts'],

    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome'
    }],

    logLevel: 'info' as const,

    framework: 'mocha' as const,
    reporters: ['spec', ['allure', { outputDir: './reports/allure-results' }]],

    mochaOpts: {
        ui: 'bdd' as const,
        timeout: 60000
    },

    autoCompileOpts: {
        autoCompile: true,
        tsNodeOpts: {
            transpileOnly: true
        }
    }
};

