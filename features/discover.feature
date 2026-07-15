@discover
Feature: Discover Paradox Games
    As a player
    I want to explore Paradox Games
    so that I can find relevant content

    Background:
        Given I am on the Paradox Discover page

    @smoke @ui
    Scenario: Main sections are visible
        Then I should see the following discover sections:
            | section         |
            | Featured Games  |
            | Latest Releases |
            | Our Brands      |
            | Our Community   |
    
    @outline @regression
    Scenario Outline: Header Navigation opens expected pages
        When I navigate to the "<link>" area
        Then the browser URL should contain "<path>"

        Examples:
        | link      | path     |
        | All games | /games   |
        | On Sale   | /on-sale |

    @transform
    Scenario: Validate sections using transformation
        Then I should see these sections: Features Games, Latest Releases, Our Brands
    
    @store
    Scenario: Store selected game between steps
        When I remember the game "Stellaris"
        Then the remembered game should be visible
    
    @mobile
    Scenario: Discover page works on mobile
        Then the Featured Games discover section should be visible
    
    @cookies
    Scenario: Browser context can store cookies
        When I add a practice cookie
        Then the practice cookie should exist

    @contexts
    Scenario: Two broser contexts keep isolated cookies
        Then two independent contexts should not share cookies

    @network
    Scenario: Discover page returns successful network responses
        Then important page responses should be successful
    
    @mock
    Scenario: Images can be blocked
        Given images are blocked
        When I reload the discover page
        Then the page should still show Featured Games

    @performance
    Scenario: Discover page loads under acceptable time
        Then the page should load in less than 7000 milliseconds
   