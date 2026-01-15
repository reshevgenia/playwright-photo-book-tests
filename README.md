Project overview

This project contains an end-to-end Playwright test for the kartenmacherei photo book configurator.
The automated scenario focuses on a high-value user journey: navigating into the photo book configurator,
uploading images and placing an image into the photo book layout.
The goal of this project is to demonstrate test design, automation approach and code structure
rather than full test coverage.


Tech stack

- playwright
- typeScript
- node.js (v18+)


How to install

- clone the repository,
- install dependencies:
npm install
- install Playwright browsers:
npx playwright install


How to run

- run the tests:
npx playwright test
- run the test in headed mode:
npx playwright test --headed


Assumptions 

- tests are executed against the public production website (kartenmacherei.de)
- no internal APIs, mocks or test environments are used
- test runs as a guest user.Authentication is intentionally excluded to keep the focus on the photo book configurator flow and to avoid introducing unnecessary dependencies to authentication mechanisms.
- no real order is placed as part of the automated test
- dummy images are used for image upload
- cookie consent banners or dynamic content may appear and are handled in the test
- selectors may change over time as this is a production system


Design decisions

The automated test focuses on a high-risk and high-value user flow:
navigating into the photo book configurator, uploading images and placing an image into the layout.
Page Objects were used to separate navigation, upload and editor interactions,keeping the code readable without overengineering.
For a larger test suite, this structure could be extended by:
- splitting components into smaller, reusable objects
- introducing shared fixtures and utilities
- adding cross-browser and device coverage
- integrating the tests into a CI pipeline
