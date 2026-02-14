
Feature: hello function
  As a user
  I want to use the hello function
  So that I can greet people by name

  Scenario: Greet a user by name
    Given the name is "Alice"
    When I call the hello function
    Then the result should be "Hello, Alice!"
