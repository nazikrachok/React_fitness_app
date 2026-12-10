import { useEffect, useState } from 'react'
import { api, getErrorMessage } from '../api/axios'

export interface Exercise {
	name: string
	reps: string
}

export type WorkoutStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED'

export interface WorkoutPlan {
	type: string
	duration: number
	exercises: Exercise[]
	aiTip: string
	status: WorkoutStatus
}

export interface ChatMessage {
	role: 'user' | 'assistant'
	text: string
}

export const useTrainer = () => {
	const [workout, setWorkout] = useState<WorkoutPlan | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)
	const [statusError, setStatusError] = useState<string | null>(null)

	const [messages, setMessages] = useState<ChatMessage[]>([])
	const [isChatLoading, setIsChatLoading] = useState(false)
	const [chatError, setChatError] = useState<string | null>(null)

	useEffect(() => {
		const fetchWorkout = async () => {
			setError(null)
			try {
				const response = await api.get<WorkoutPlan>('/trainer/today')
				setWorkout(response.data)
			} catch (err) {
				setError(getErrorMessage(err, 'Failed to load today’s workout.'))
			} finally {
				setIsLoading(false)
			}
		}

		fetchWorkout()
	}, [])

	const startWorkout = async () => {
		setIsUpdatingStatus(true)
		setStatusError(null)
		try {
			const response = await api.post<WorkoutPlan>('/trainer/today/start')
			setWorkout(response.data)
		} catch (err) {
			setStatusError(getErrorMessage(err, 'Failed to update workout status.'))
		} finally {
			setIsUpdatingStatus(false)
		}
	}

	const sendChatMessage = async (message: string) => {
		const trimmed = message.trim()
		if (!trimmed) return

		setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
		setIsChatLoading(true)
		setChatError(null)
		try {
			const response = await api.post<{ reply: string }>('/trainer/chat', {
				message: trimmed
			})
			setMessages((prev) => [
				...prev,
				{ role: 'assistant', text: response.data.reply }
			])
		} catch (err) {
			setChatError(getErrorMessage(err, 'Failed to get AI trainer response.'))
		} finally {
			setIsChatLoading(false)
		}
	}

	return {
		workout,
		isLoading,
		error,
		startWorkout,
		isUpdatingStatus,
		statusError,
		messages,
		sendChatMessage,
		isChatLoading,
		chatError
	}
}
