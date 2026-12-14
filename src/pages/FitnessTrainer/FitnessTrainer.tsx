import React, { useState } from 'react'
import { PageLayout } from '../../components/PageLayout/PageLayout'
import {
	FiMessageSquare,
	FiPlay,
	FiInfo,
	FiCheck,
	FiSend
} from 'react-icons/fi'
import { useTrainer, type WorkoutStatus } from '../../hooks/useTrainer'
import styles from './FitnessTrainer.module.css'

const STATUS_LABELS: Record<WorkoutStatus, string> = {
	PLANNED: 'Planned',
	IN_PROGRESS: 'In progress',
	COMPLETED: 'Completed'
}

const BUTTON_LABELS: Record<WorkoutStatus, string> = {
	PLANNED: 'Start workout',
	IN_PROGRESS: 'Complete workout',
	COMPLETED: 'Completed'
}

export const FitnessTrainer: React.FC = () => {
	const {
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
	} = useTrainer()
	const [chatInput, setChatInput] = useState('')

	const handleChatSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		if (!chatInput.trim() || isChatLoading) return
		const text = chatInput
		setChatInput('')
		await sendChatMessage(text)
	}

	if (isLoading) {
		return (
			<PageLayout>
				<div className={styles.header}>
					<h1 className={styles.title}>Loading your AI workout...</h1>
				</div>
			</PageLayout>
		)
	}

	if (error || !workout) {
		return (
			<PageLayout>
				<div className={styles.header}>
					<h1 className={styles.title}>AI fitness trainer</h1>
					<div className={styles.errorBanner}>
						{error || 'Could not load today’s workout.'}
					</div>
				</div>
			</PageLayout>
		)
	}

	const isCompleted = workout.status === 'COMPLETED'

	return (
		<PageLayout>
			<div className={styles.header}>
				<h1 className={styles.title}>AI fitness trainer</h1>
			</div>

			<div className={styles.grid}>
				<div className={styles.leftColumn}>
					<h2 className={styles.subtitle}>AI trainer</h2>
					<p className={styles.description}>
						Based on your goals and previous activity, here’s your recommended
						workout
					</p>

					<div className={styles.chatBox}>
						<div
							className={styles.chatMessages}
							data-testid='trainer-chat-messages'
						>
							{messages.length === 0 ? (
								<div className={styles.chatPlaceholder}>
									<FiMessageSquare className={styles.chatIcon} />
									<span>
										Ask questions about form, substitutions, or intensity.
									</span>
								</div>
							) : (
								messages.map((msg, idx) => (
									<div
										key={idx}
										className={
											msg.role === 'user'
												? styles.userMessage
												: styles.assistantMessage
										}
									>
										<strong>{msg.role === 'user' ? 'You' : 'AI'}:</strong>{' '}
										{msg.text}
									</div>
								))
							)}
							{isChatLoading && (
								<div className={styles.assistantMessage}>Thinking...</div>
							)}
						</div>

						{chatError && (
							<div
								className={styles.chatError}
								data-testid='trainer-chat-error'
							>
								{chatError}
							</div>
						)}

						<form className={styles.chatForm} onSubmit={handleChatSubmit}>
							<input
								type='text'
								placeholder='Ask AI about your workout...'
								data-testid='trainer-chat-input'
								className={styles.chatInput}
								value={chatInput}
								onChange={(e) => setChatInput(e.target.value)}
								disabled={isChatLoading}
							/>
							<button
								type='submit'
								data-testid='trainer-chat-send-btn'
								className={styles.chatSendBtn}
								disabled={isChatLoading || !chatInput.trim()}
							>
								<FiSend /> Send
							</button>
						</form>
					</div>
				</div>

				<div className={styles.rightColumn}>
					<div className={styles.workoutCard} data-testid='workout-card'>
						<div className={styles.cardHeaderRow}>
							<h3 className={styles.cardTitle}>Today’s workout</h3>
							<span className={styles.statusBadge} data-testid='workout-status'>
								{STATUS_LABELS[workout.status]}
							</span>
						</div>
						<h4 className={styles.workoutType} data-testid='workout-type'>
							{workout.type}
						</h4>

						<ul
							className={styles.exerciseList}
							data-testid='workout-exercise-list'
						>
							{workout.exercises.map((exercise, index) => (
								<li key={index}>
									<span className={styles.exerciseName}>{exercise.name}</span>
									<span className={styles.exerciseReps}>{exercise.reps}</span>
								</li>
							))}
						</ul>

						<div className={styles.duration} data-testid='workout-duration'>
							Duration: {workout.duration} min
						</div>

						{statusError && (
							<div className={styles.errorBanner}>{statusError}</div>
						)}

						<button
							type='button'
							data-testid='workout-action-btn'
							className={styles.startBtn}
							onClick={startWorkout}
							disabled={isCompleted || isUpdatingStatus}
						>
							{isCompleted ? <FiCheck /> : <FiPlay />}
							{isUpdatingStatus ? 'Updating...' : BUTTON_LABELS[workout.status]}
						</button>
					</div>

					<div
						className={styles.recommendationCard}
						data-testid='workout-recommendation'
					>
						<h3 className={styles.recommendationTitle}>
							<FiInfo /> AI recommendation:
						</h3>
						<p className={styles.recommendationText}>{workout.aiTip}</p>
					</div>
				</div>
			</div>
		</PageLayout>
	)
}
