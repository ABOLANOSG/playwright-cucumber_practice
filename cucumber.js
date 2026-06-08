module.exports = {
    default: {
        requireModule: ["ts-node/register"],
        require: [
            "framework/support/world.ts",
            "framework/steps/**/*.ts",
            "framework/hooks/**/*.ts"
        ],
        paths: ["tests/features/**/*.feature"],
        format: [
            "progress",
            "html:reports/cucumber-report.html",
            "json:reports/cucumber-report.json",
            "allure-cucumberjs/reporter"
        ],
        publishQuiet: true
    }
}