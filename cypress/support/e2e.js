// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// You can freely modify this file to add your own
// custom commands and overrides.
//
// ***********************************************************
//
// When running tests we want to suppress any
// unhandled errors and make Cypress fail instead
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test
  return false
})

// Custom commands
Cypress.Commands.add('getByTestId', { prevSubject: false }, (testId) => {
  return cy.get(`[data-testid="${testId}"]`)
})

Cypress.Commands.add('getBySel', { prevSubject: false }, (selector) => {
  return cy.get(selector)
})

Cypress.Commands.add('getBySelLike', { prevSubject: false }, (selector) => {
  return cy.get(`[class*="${selector}"]`)
})
