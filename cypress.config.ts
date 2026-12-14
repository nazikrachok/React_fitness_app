import { defineConfig } from 'cypress'

export default defineConfig({
	trashAssetsBeforeRuns: false,
	expose: {
		apiUrl: 'http://localhost:8080/api'
	},
	e2e: {
		baseUrl: 'http://localhost:5173',
		defaultCommandTimeout: 8000,
		viewportWidth: 1280,
		viewportHeight: 800,
		screenshotOnRunFailure: true,
		setupNodeEvents(on, config) {
			on('task', {
				log(message: unknown) {
					console.log(message)
					return null
				}
			})
			return config
		}
	}
})
