import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

export const api = axios.create({
	baseURL: BASE_URL,
	headers: {
		'Content-Type': 'application/json'
	}
})

api.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem('token')
		if (token && config.headers) {
			config.headers.Authorization = `Bearer ${token}`
		}
		if (config.data instanceof FormData && config.headers) {
			config.headers.delete('Content-Type')
		}
		return config
	},
	(error) => {
		return Promise.reject(error)
	}
)

api.interceptors.response.use(
	(response) => response,
	(error) => {
		const requestUrl: string = error.config?.url || ''
		const isAuthRequest = requestUrl.includes('/auth/')

		if (error.response?.status === 401 && !isAuthRequest) {
			localStorage.removeItem('token')
			if (window.location.pathname !== '/') {
				window.location.assign('/')
			}
		}

		return Promise.reject(error)
	}
)

export const getErrorMessage = (
	err: unknown,
	fallback = 'Something went wrong. Please try again.'
): string => {
	if (axios.isAxiosError(err)) {
		const data = err.response?.data as
			{ message?: string; reason?: string } | string | undefined
		if (typeof data === 'string' && data.trim()) {
			return data
		}
		if (data && typeof data === 'object') {
			if (data.message) return data.message
			if (data.reason) return data.reason
		}
		if (err.message) return err.message
	}
	return fallback
}
