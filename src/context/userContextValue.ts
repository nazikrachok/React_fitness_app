import { createContext } from 'react'

export interface UserProfile {
	id: number | string
	email: string
	firstName: string
	lastName: string
	caloriesGoal: number
	waterGoalLiters: number
}

export interface UpdateUserPayload {
	firstName?: string
	lastName?: string
	caloriesGoal?: number
	waterGoalLiters?: number
}

export interface UserContextValue {
	user: UserProfile | null
	isLoading: boolean
	error: string | null
	refreshUser: () => Promise<void>
	updateUser: (payload: UpdateUserPayload) => Promise<UserProfile>
}

export const UserContext = createContext<UserContextValue | null>(null)
