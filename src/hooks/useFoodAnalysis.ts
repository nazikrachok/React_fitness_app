import { useState } from 'react'
import { api, getErrorMessage } from '../api/axios'

export interface FoodAnalysisResult {
	name: string
	calories: number
	protein: number
	carbs: number
	fat: number
	portion: number
}

export const useFoodAnalysis = () => {
	const [isLoading, setIsLoading] = useState(false)
	const [result, setResult] = useState<FoodAnalysisResult | null>(null)
	const [error, setError] = useState<string | null>(null)

	const analyzeFood = async (file: File) => {
		setIsLoading(true)
		setError(null)
		const formData = new FormData()
		formData.append('image', file)

		try {
			const response = await api.post<FoodAnalysisResult>(
				'/food/analyze',
				formData
			)
			setResult(response.data)
		} catch (err) {
			setError(getErrorMessage(err, 'Failed to analyze food image.'))
		} finally {
			setIsLoading(false)
		}
	}

	return { analyzeFood, isLoading, result, error }
}
