module.exports = {
    default: {
        requireModule: ["ts-node/register"],
        require: [
            "framework/steps/**/*.ts",
            "framework/hooks/**/*.ts",
            "framework/support/**/*.ts"
        ],
        paths: ["./features/**/*.feature"],
        format: [
            "message",
            "summary",
            "progress-bar",
            "html:reports/cucumber-report.html",
            "json:reports/cucumber-report.json",
            "allure-cucumberjs/reporter"
        ],
        publishQuiet: true
    }
}