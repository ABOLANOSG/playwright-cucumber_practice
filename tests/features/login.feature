@login
Feature: Login as different users

    Background:
        Given I open the main page
        Then the page should have a title
        When I open the login page

    Scenario: User in LMS group login
        And I login as an LMS user
        Then The LMS page is open
