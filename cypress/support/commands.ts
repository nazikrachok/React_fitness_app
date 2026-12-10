/// <reference types="cypress" />

export interface TestUser {
	email: string
	password: string
	firstName: string
	lastName: string
	token: string
}

declare global {
	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace Cypress {
		interface Chainable {
			registerAndLogin(
				overrides?: Partial<Omit<TestUser, 'token'>>
			): Chainable<TestUser>
		}
	}
}

Cypress.Commands.add('registerAndLogin', (overrides = {}) => {
	const apiUrl =
		(Cypress.expose('apiUrl') as string) || 'http://localhost:8080/api'
	const uniqueId = `${Date.now()}_${Math.floor(Math.random() * 10000)}`
	const email = overrides.email || `e2e_${uniqueId}@fitai.test`
	const password = overrides.password || 'Password123!'
	const firstName = overrides.firstName || 'Nazar'
	const lastName = overrides.lastName || 'Tester'

	return cy
		.request({
			method: 'POST',
			url: `${apiUrl}/auth/signup`,
			body: { email, password, firstName, lastName }
		})
		.then((signupRes) => {
			expect(signupRes.status).to.eq(201)
			return cy.request({
				method: 'POST',
				url: `${apiUrl}/auth/login`,
				body: { email, password }
			})
		})
		.then((loginRes) => {
			expect(loginRes.status).to.eq(200)
			const token = loginRes.body.token as string
			expect(token).to.be.a('string')
			expect(token.length).to.be.greaterThan(0)

			return cy
				.request({
					method: 'PATCH',
					url: `${apiUrl}/users/me`,
					headers: {
						Authorization: `Bearer ${token}`
					},
					body: { firstName, lastName }
				})
				.then((patchRes) => {
					expect(patchRes.status).to.eq(200)
					return cy.visit('/', {
						onBeforeLoad(win) {
							win.localStorage.setItem('token', token)
						}
					})
				})
				.then(() => ({
					email,
					password,
					firstName,
					lastName,
					token
				}))
		})
})
