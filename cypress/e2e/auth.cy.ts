describe('Authentication & Route Protection', () => {
	beforeEach(() => {
		cy.clearLocalStorage()
	})

	it('redirects unauthenticated users from /home to /', () => {
		cy.visit('/home')
		cy.location('pathname').should('eq', '/')
		cy.get('[data-testid="tab-signin"]').should('be.visible')
	})

	it('shows an error message on invalid credentials', () => {
		cy.intercept('POST', '**/api/auth/login').as('loginRequest')

		cy.visit('/')
		cy.get('[data-testid="input-email"]').type('nonexistent@fitai.test')
		cy.get('[data-testid="input-password"]').type('WrongPassword123!')
		cy.get('[data-testid="auth-submit-btn"]').click()

		cy.wait('@loginRequest').its('response.statusCode').should('eq', 401)
		cy.get('[data-testid="auth-error"]')
			.should('be.visible')
			.and('not.be.empty')
		cy.location('pathname').should('eq', '/')
	})

	it('registers a new user, logs in automatically, and shows firstName on /home', () => {
		const uniqueId = `${Date.now()}_${Math.floor(Math.random() * 10000)}`
		const email = `e2e_${uniqueId}@fitai.test`
		const firstName = 'Olena'
		const lastName = 'Koval'

		cy.intercept('POST', '**/api/auth/signup').as('signupRequest')
		cy.intercept('POST', '**/api/auth/login').as('loginRequest')

		cy.visit('/')
		cy.get('[data-testid="tab-signup"]').click()
		cy.get('[data-testid="input-first-name"]').type(firstName)
		cy.get('[data-testid="input-last-name"]').type(lastName)
		cy.get('[data-testid="input-email"]').type(email)
		cy.get('[data-testid="input-password"]').type('Password123!')
		cy.get('[data-testid="auth-submit-btn"]').click()

		cy.wait('@signupRequest').its('response.statusCode').should('eq', 201)
		cy.wait('@loginRequest').its('response.statusCode').should('eq', 200)

		cy.location('pathname').should('eq', '/home')
		cy.get('[data-testid="dashboard-greeting"]').should('contain', firstName)
		cy.get('[data-testid="topbar-user-name"]').should('contain', firstName)
	})
})
