@smoke
Feature: Home page

  Scenario: Home page loads
    Given I open the home page
    Then The page should have a title

  Scenario: Home page loads incorrect
    Given I open the home page
    Then The test fail if the title is incorrect