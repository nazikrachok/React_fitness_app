import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getErrorMessage } from '../api/axios'

export interface SignupPayload {
	email: string
	password: string
	firstName: string
	lastName: string
}

export const useAuth = () => {
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const navigate = useNavigate()

	const clearError = () => setError(null)

	const login = async (email: string, password: string) => {
		setIsLoading(true)
		setError(null)
		try {
			const response = await api.post<{ token: string }>('/auth/login', {
				email,
				password
			})
			localStorage.setItem('token', response.data.token)
			navigate('/home')
		} catch (err) {
			setError(
				getErrorMessage(err, 'Login failed. Please check your credentials.')
			)
		} finally {
			setIsLoading(false)
		}
	}

	const signup = async (payload: SignupPayload) => {
		setIsLoading(true)
		setError(null)
		try {
			await api.post('/auth/signup', payload)
			const loginResponse = await api.post<{ token: string }>('/auth/login', {
				email: payload.email,
				password: payload.password
			})
			localStorage.setItem('token', loginResponse.data.token)
			await api.patch('/users/me', {
				firstName: payload.firstName,
				lastName: payload.lastName
			})
			navigate('/home')
		} catch (err) {
			setError(getErrorMessage(err, 'Sign up failed. Please try again.'))
		} finally {
			setIsLoading(false)
		}
	}

	const logout = () => {
		localStorage.removeItem('token')
		navigate('/')
	}

	return { login, signup, logout, clearError, isLoading, error }
}
