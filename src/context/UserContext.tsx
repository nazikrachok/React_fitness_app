import React, { useCallback, useEffect, useState } from 'react'
import { api, getErrorMessage } from '../api/axios'
import {
	UserContext,
	type UpdateUserPayload,
	type UserProfile
} from './userContextValue'

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
	children
}) => {
	const [user, setUser] = useState<UserProfile | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	const refreshUser = useCallback(async () => {
		setIsLoading(true)
		setError(null)
		try {
			const response = await api.get<UserProfile>('/users/me')
			setUser(response.data)
		} catch (err) {
			setError(getErrorMessage(err, 'Failed to load user profile.'))
		} finally {
			setIsLoading(false)
		}
	}, [])

	const updateUser = useCallback(async (payload: UpdateUserPayload) => {
		const response = await api.patch<UserProfile>('/users/me', payload)
		setUser(response.data)
		return response.data
	}, [])

	useEffect(() => {
		let cancelled = false
		const loadInitialUser = async () => {
			try {
				const response = await api.get<UserProfile>('/users/me')
				if (!cancelled) {
					setUser(response.data)
					setError(null)
				}
			} catch (err) {
				if (!cancelled) {
					setError(getErrorMessage(err, 'Failed to load user profile.'))
				}
			} finally {
				if (!cancelled) {
					setIsLoading(false)
				}
			}
		}

		loadInitialUser()
		return () => {
			cancelled = true
		}
	}, [])

	return (
		<UserContext.Provider
			value={{ user, isLoading, error, refreshUser, updateUser }}
		>
			{children}
		</UserContext.Provider>
	)
}
