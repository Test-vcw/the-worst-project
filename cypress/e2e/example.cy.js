describe('Example E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should load the homepage', () => {
    cy.title().should('include', 'Example Domain')
  })

  it('should have the correct heading', () => {
    cy.get('h1').should('contain', 'Example Domain')
  })

  it('should have a working link', () => {
    cy.get('a').should('have.attr', 'href', 'https://www.iana.org/domains/example')
    cy.get('a').should('contain', 'More information...')
  })

  it('should navigate to Google and search', () => {
    cy.visit('https://www.google.com')
    cy.get('input[name="q"]').type('cypress testing{enter}')
    cy.url().should('include', 'search')
    cy.title().should('include', 'cypress')
  })
})
