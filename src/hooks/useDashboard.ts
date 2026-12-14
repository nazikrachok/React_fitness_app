import { useCallback, useEffect, useState } from 'react'
import { api, getErrorMessage } from '../api/axios'

export interface DashboardData {
	caloriesIntake: number
	caloriesGoal: number
	waterLiters: number
	proteinGrams: number
	workoutMinutes: number
	aiAdvice: string
}

interface HydrationResponse {
	liters: number
	totalTodayLiters: number
}

export const useDashboard = () => {
	const [data, setData] = useState<DashboardData | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const [isHydrating, setIsHydrating] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [hydrationError, setHydrationError] = useState<string | null>(null)

	const fetchDashboardData = useCallback(async () => {
		setIsLoading(true)
		setError(null)
		try {
			const response = await api.get<DashboardData>('/dashboard/today')
			setData(response.data)
		} catch (err) {
			setError(getErrorMessage(err, 'Failed to load dashboard data.'))
		} finally {
			setIsLoading(false)
		}
	}, [])

	useEffect(() => {
		let cancelled = false
		const loadInitialDashboard = async () => {
			try {
				const response = await api.get<DashboardData>('/dashboard/today')
				if (!cancelled) {
					setData(response.data)
					setError(null)
				}
			} catch (err) {
				if (!cancelled) {
					setError(getErrorMessage(err, 'Failed to load dashboard data.'))
				}
			} finally {
				if (!cancelled) {
					setIsLoading(false)
				}
			}
		}

		loadInitialDashboard()
		return () => {
			cancelled = true
		}
	}, [])

	const addWater = async (liters: number) => {
		setIsHydrating(true)
		setHydrationError(null)
		try {
			await api.post<HydrationResponse>('/hydration', { liters })
			const response = await api.get<DashboardData>('/dashboard/today')
			setData(response.data)
		} catch (err) {
			setHydrationError(getErrorMessage(err, 'Failed to log water intake.'))
		} finally {
			setIsHydrating(false)
		}
	}

	return {
		data,
		isLoading,
		isHydrating,
		error,
		hydrationError,
		refreshDashboard: fetchDashboardData,
		addWater
	}
}
