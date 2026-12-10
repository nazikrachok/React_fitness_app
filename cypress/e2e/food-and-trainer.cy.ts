describe('Food Analysis & AI Fitness Trainer', () => {
	it('analyzes an uploaded meal photo and reflects calories on the dashboard', () => {
		cy.registerAndLogin()
		cy.visit('/food')

		cy.intercept('POST', '**/api/food/analyze').as('analyzeFood')

		cy.get('[data-testid="food-file-input"]').selectFile(
			'cypress/fixtures/chicken-salad.png',
			{ force: true }
		)

		cy.wait('@analyzeFood').its('response.statusCode').should('eq', 200)

		cy.get('[data-testid="food-result-card"]').should('be.visible')
		cy.get('[data-testid="food-result-portion"]').should('contain', 'g')
		cy.get('[data-testid="food-result-calories"]').should('contain', 'kcal')
		cy.get('[data-testid="food-result-protein"]').should('contain', 'g')
		cy.get('[data-testid="food-result-carbs"]').should('contain', 'g')
		cy.get('[data-testid="food-result-fat"]').should('contain', 'g')

		cy.get('[data-testid="nav-dashboard"]').click()
		cy.location('pathname').should('eq', '/home')

		cy.get('[data-testid="calories-intake"]')
			.invoke('text')
			.then((text) => {
				expect(Number(text.trim())).to.be.greaterThan(0)
			})
	})

	it('displays today workout, advances workout status, and replies in trainer chat', () => {
		cy.registerAndLogin()
		cy.visit('/trainer')

		cy.get('[data-testid="workout-card"]').should('be.visible')
		cy.get('[data-testid="workout-type"]').should('not.be.empty')
		cy.get('[data-testid="workout-exercise-list"] li').should(
			'have.length.greaterThan',
			0
		)
		cy.get('[data-testid="workout-status"]').should('contain', 'Planned')

		cy.intercept('POST', '**/api/trainer/today/start').as('startWorkout')
		cy.get('[data-testid="workout-action-btn"]').click()
		cy.wait('@startWorkout').its('response.statusCode').should('eq', 200)

		cy.get('[data-testid="workout-status"]').should('contain', 'In progress')
		cy.get('[data-testid="workout-action-btn"]').should(
			'contain',
			'Complete workout'
		)

		cy.intercept('POST', '**/api/trainer/chat').as('trainerChat')
		cy.get('[data-testid="trainer-chat-input"]').type(
			'What can I substitute for bench press?'
		)
		cy.get('[data-testid="trainer-chat-send-btn"]').click()

		cy.wait('@trainerChat').its('response.statusCode').should('eq', 200)
		cy.get('[data-testid="trainer-chat-messages"]')
			.should('contain', 'What can I substitute for bench press?')
			.and('contain', 'AI:')
	})
})
