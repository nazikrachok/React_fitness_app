describe('Dashboard Hydration & Settings Persistence', () => {
	it('displays dashboard stats, logs +0.25 L water, and persists across reload', () => {
		cy.registerAndLogin()
		cy.visit('/home')

		cy.get('[data-testid="calories-goal"]')
			.should('be.visible')
			.and('not.be.empty')
		cy.get('[data-testid="stat-water-liters"]')
			.should('be.visible')
			.and('contain', 'L')
		cy.get('[data-testid="ai-advice"]').should('be.visible').and('not.be.empty')

		cy.intercept('POST', '**/api/hydration').as('logHydration')
		cy.intercept('GET', '**/api/dashboard/today').as('refreshDashboard')

		cy.get('[data-testid="add-water-btn"]').click()
		cy.wait('@logHydration').its('response.statusCode').should('eq', 201)
		cy.wait('@refreshDashboard').its('response.statusCode').should('eq', 200)

		cy.get('[data-testid="stat-water-liters"]').should('contain', '0.25 L')
		cy.get('[data-testid="hydration-progress"]').should('contain', '0.25')

		cy.reload()
		cy.get('[data-testid="stat-water-liters"]').should('contain', '0.25 L')
	})

	it('updates profile and daily goals in /settings and persists after reload', () => {
		cy.registerAndLogin()
		cy.visit('/home')

		cy.get('[data-testid="nav-settings"]').click()
		cy.location('pathname').should('eq', '/settings')

		cy.intercept('PATCH', '**/api/users/me').as('updateProfile')

		cy.get('[data-testid="settings-first-name"]').clear().type('Taras')
		cy.get('[data-testid="settings-calories-goal"]').clear().type('2500')
		cy.get('[data-testid="settings-water-goal"]').clear().type('3')
		cy.get('[data-testid="settings-save-btn"]').click()

		cy.wait('@updateProfile').its('response.statusCode').should('eq', 200)
		cy.get('[data-testid="settings-success"]').should('be.visible')
		cy.get('[data-testid="topbar-user-name"]').should('contain', 'Taras')

		cy.reload()
		cy.get('[data-testid="settings-first-name"]').should('have.value', 'Taras')
		cy.get('[data-testid="settings-calories-goal"]').should(
			'have.value',
			'2500'
		)
		cy.get('[data-testid="settings-water-goal"]').should('have.value', '3')
		cy.get('[data-testid="topbar-user-name"]').should('contain', 'Taras')
	})
})
