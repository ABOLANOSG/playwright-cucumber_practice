module.exports = {
    default: {
        requireModule: ["ts-node/register"],
        require: [
            "framework/steps/**/*.ts",
            "framework/hooks/**/*.ts"
        ],
        paths: ["features/**/*.feature"],
        format: [
            "summary",
            "html:reports/cucumber-report.html",
            "json:reports/cucumber-report.json",
            "allure-cucumberjs/reporter"
        ],
        publishQuiet: true
    }
}