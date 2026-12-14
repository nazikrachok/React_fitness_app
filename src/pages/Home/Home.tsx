import React from 'react'
import { Link } from 'react-router-dom'
import { PageLayout } from '../../components/PageLayout/PageLayout'
import {
	FiClock,
	FiDroplet,
	FiStar,
	FiArrowRight,
	FiPlus
} from 'react-icons/fi'
import { useDashboard } from '../../hooks/useDashboard'
import { useUser } from '../../hooks/useUser'
import styles from './Home.module.css'

export const Home: React.FC = () => {
	const {
		data,
		isLoading,
		isHydrating,
		error,
		hydrationError,
		refreshDashboard,
		addWater
	} = useDashboard()
	const { user } = useUser()

	if (isLoading) {
		return (
			<PageLayout>
				<div className={styles.header}>
					<h1 className={styles.title}>Loading your dashboard...</h1>
				</div>
			</PageLayout>
		)
	}

	if (error || !data) {
		return (
			<PageLayout>
				<div className={styles.header}>
					<h1 className={styles.title}>Dashboard unavailable</h1>
					<p className={styles.errorText}>
						{error || 'Could not load your daily progress.'}
					</p>
					<button
						type='button'
						className={styles.retryBtn}
						onClick={refreshDashboard}
					>
						Try again
					</button>
				</div>
			</PageLayout>
		)
	}

	const progressPercentage =
		data.caloriesGoal > 0
			? Math.min(
					100,
					Math.max(0, (data.caloriesIntake / data.caloriesGoal) * 100)
				)
			: 0
	const waterGoal = user?.waterGoalLiters ?? 2.5
	const greetingName = user?.firstName || 'there'

	return (
		<PageLayout>
			<div className={styles.header}>
				<h1 className={styles.title} data-testid='dashboard-greeting'>
					Good morning, {greetingName}!
				</h1>
				<h2 className={styles.subtitle}>Here’s your progress for today</h2>
			</div>

			<div className={styles.topGrid}>
				<div className={styles.column}>
					<div className={styles.card}>
						<h3 className={styles.cardTitle}>Calories</h3>
						<div className={styles.caloriesInfo}>
							<span className={styles.bigNumber}>
								<span data-testid='calories-intake'>{data.caloriesIntake}</span>{' '}
								<small>
									/<span data-testid='calories-goal'>{data.caloriesGoal}</span>
								</small>
							</span>
							<span className={styles.remaining}>
								{data.caloriesGoal - data.caloriesIntake} remaining
							</span>
						</div>
						<div className={styles.progressBar}>
							<div
								className={styles.progressFill}
								style={{ width: `${progressPercentage}%` }}
							></div>
						</div>
					</div>

					<div className={`${styles.card} ${styles.aiCard}`}>
						<h3 className={styles.cardTitle}>✨ AI nutrition advice</h3>
						<p className={styles.aiText} data-testid='ai-advice'>
							{data.aiAdvice}
						</p>
					</div>
				</div>

				<div className={styles.column}>
					<div className={styles.card}>
						<h3 className={styles.cardTitle}>Today</h3>
						<ul className={styles.statsList}>
							<li>
								<div className={styles.statLabel}>
									<FiClock /> Workout
								</div>
								<div
									className={styles.statValue}
									data-testid='stat-workout-minutes'
								>
									{data.workoutMinutes} min
								</div>
							</li>
							<li>
								<div className={styles.statLabel}>
									<FiDroplet /> Water
								</div>
								<div
									className={styles.statValue}
									data-testid='stat-water-liters'
								>
									{data.waterLiters} L
								</div>
							</li>
							<li>
								<div className={styles.statLabel}>
									<FiStar /> Protein
								</div>
								<div
									className={styles.statValue}
									data-testid='stat-protein-grams'
								>
									{data.proteinGrams} g
								</div>
							</li>
						</ul>
					</div>
				</div>
			</div>

			<div className={styles.planSection}>
				<h2 className={styles.sectionTitle}>Today plan</h2>
				{hydrationError && (
					<div className={styles.errorBanner}>{hydrationError}</div>
				)}
				<div className={styles.planGrid}>
					<div className={styles.planCard}>
						<h4 className={styles.planTitle}>Workout</h4>
						<p className={styles.planMain}>Today&apos;s session</p>
						<p className={styles.planSub}>
							{data.workoutMinutes} min completed
						</p>
						<Link
							to='/trainer'
							className={styles.planLink}
							data-testid='plan-workout-link'
						>
							Start <FiArrowRight />
						</Link>
					</div>

					<div className={styles.planCard}>
						<h4 className={styles.planTitle}>Nutrition</h4>
						<p className={styles.planMain}>{data.caloriesIntake} kcal</p>
						<p className={styles.planSub}>{data.proteinGrams} g protein</p>
						<Link
							to='/food'
							className={styles.planLink}
							data-testid='plan-nutrition-link'
						>
							Open <FiArrowRight />
						</Link>
					</div>

					<div className={styles.planCard}>
						<h4 className={styles.planTitle}>Hydration</h4>
						<p className={styles.planMain} data-testid='hydration-progress'>
							{data.waterLiters} / {waterGoal} L
						</p>
						<p className={styles.planSub}>Keep drinking</p>
						<button
							type='button'
							data-testid='add-water-btn'
							className={styles.waterBtn}
							onClick={() => addWater(0.25)}
							disabled={isHydrating}
						>
							<FiPlus /> {isHydrating ? 'Logging...' : '+0.25 L'}
						</button>
					</div>
				</div>
			</div>
		</PageLayout>
	)
}
