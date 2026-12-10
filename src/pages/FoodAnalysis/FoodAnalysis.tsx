import React from 'react'
import { PageLayout } from '../../components/PageLayout/PageLayout'
import { FiCamera } from 'react-icons/fi'
import { useFoodAnalysis } from '../../hooks/useFoodAnalysis'
import styles from './FoodAnalysis.module.css'

export const FoodAnalysis: React.FC = () => {
	const { analyzeFood, isLoading, result, error } = useFoodAnalysis()

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (file) {
			analyzeFood(file)
			e.target.value = ''
		}
	}

	return (
		<PageLayout>
			<div className={styles.header}>
				<h1 className={styles.title}>Calories</h1>
				<h2 className={styles.subtitle}>Analyze your meal using AI</h2>
			</div>

			<div className={styles.content}>
				<div className={styles.uploadArea}>
					<input
						type='file'
						id='file-upload'
						data-testid='food-file-input'
						className={styles.fileInput}
						onChange={handleFileChange}
						accept='image/*'
						disabled={isLoading}
					/>
					<label
						htmlFor='file-upload'
						className={styles.uploadLabel}
						data-testid='food-upload-label'
					>
						<FiCamera className={styles.cameraIcon} />
						<span>
							{isLoading ? 'Analyzing...' : 'Take a photo or upload one'}
						</span>
					</label>
				</div>

				{error && (
					<div className={styles.errorBanner} data-testid='food-error'>
						{error}
					</div>
				)}

				{result ? (
					<div className={styles.analysisInfo} data-testid='food-result-card'>
						<h3 className={styles.infoTitle} data-testid='food-result-name'>
							Analysis Result: {result.name}
						</h3>
						<ul className={styles.infoList}>
							<li data-testid='food-result-portion'>
								Portion: {result.portion} g
							</li>
							<li data-testid='food-result-calories'>
								Calories: {result.calories} kcal
							</li>
							<li data-testid='food-result-protein'>
								Protein: {result.protein} g
							</li>
							<li data-testid='food-result-carbs'>Carbs: {result.carbs} g</li>
							<li data-testid='food-result-fat'>Fat: {result.fat} g</li>
						</ul>
					</div>
				) : (
					<div className={styles.analysisInfo}>
						<h3 className={styles.infoTitle}>AI will analyze:</h3>
						<ul className={styles.infoList}>
							<li>Food products</li>
							<li>Estimated portion</li>
							<li>Calories</li>
							<li>Protein / Carbs / Fat</li>
						</ul>
					</div>
				)}
			</div>
		</PageLayout>
	)
}
