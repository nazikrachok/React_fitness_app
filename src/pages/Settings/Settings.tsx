import React, { useState } from 'react'
import { PageLayout } from '../../components/PageLayout/PageLayout'
import { InputField } from '../../components/InputField/InputField'
import { Button } from '../../components/Button/Button'
import { useUser } from '../../hooks/useUser'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage } from '../../api/axios'
import type {
	UpdateUserPayload,
	UserProfile
} from '../../context/userContextValue'
import styles from './Settings.module.css'

interface SettingsFormProps {
	user: UserProfile
	onSave: (payload: UpdateUserPayload) => Promise<UserProfile>
	onLogout: () => void
}

const SettingsForm: React.FC<SettingsFormProps> = ({
	user,
	onSave,
	onLogout
}) => {
	const [firstName, setFirstName] = useState(user.firstName ?? '')
	const [lastName, setLastName] = useState(user.lastName ?? '')
	const [caloriesGoal, setCaloriesGoal] = useState(String(user.caloriesGoal))
	const [waterGoalLiters, setWaterGoalLiters] = useState(
		String(user.waterGoalLiters)
	)

	const [isSaving, setIsSaving] = useState(false)
	const [saveError, setSaveError] = useState<string | null>(null)
	const [successMessage, setSuccessMessage] = useState<string | null>(null)

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setIsSaving(true)
		setSaveError(null)
		setSuccessMessage(null)

		try {
			await onSave({
				firstName: firstName.trim(),
				lastName: lastName.trim(),
				caloriesGoal: Number(caloriesGoal),
				waterGoalLiters: Number(waterGoalLiters)
			})
			setSuccessMessage('Profile and goals updated.')
		} catch (err) {
			setSaveError(getErrorMessage(err, 'Failed to save settings.'))
		} finally {
			setIsSaving(false)
		}
	}

	return (
		<form onSubmit={handleSubmit} data-testid='settings-form'>
			{saveError && (
				<div className={styles.errorBanner} data-testid='settings-error'>
					{saveError}
				</div>
			)}
			{successMessage && (
				<div className={styles.successBanner} data-testid='settings-success'>
					{successMessage}
				</div>
			)}

			<div className={styles.row}>
				<InputField
					label='First name'
					type='text'
					data-testid='settings-first-name'
					value={firstName}
					required
					onChange={(e) => setFirstName(e.target.value)}
				/>
				<InputField
					label='Last name'
					type='text'
					data-testid='settings-last-name'
					value={lastName}
					required
					onChange={(e) => setLastName(e.target.value)}
				/>
			</div>

			<div className={styles.row}>
				<InputField
					label='Daily calories goal (kcal)'
					type='number'
					min={1}
					step={1}
					data-testid='settings-calories-goal'
					value={caloriesGoal}
					required
					onChange={(e) => setCaloriesGoal(e.target.value)}
				/>
				<InputField
					label='Daily water goal (L)'
					type='number'
					min={0.1}
					step='any'
					data-testid='settings-water-goal'
					value={waterGoalLiters}
					required
					onChange={(e) => setWaterGoalLiters(e.target.value)}
				/>
			</div>

			<div className={styles.actions}>
				<Button
					type='submit'
					variant='primary'
					data-testid='settings-save-btn'
					disabled={isSaving}
				>
					{isSaving ? 'Saving...' : 'Save changes'}
				</Button>
				<Button
					type='button'
					variant='outline'
					data-testid='settings-logout-btn'
					onClick={onLogout}
				>
					Log out
				</Button>
			</div>
		</form>
	)
}

export const Settings: React.FC = () => {
	const { user, isLoading, error: loadError, updateUser } = useUser()
	const { logout } = useAuth()

	return (
		<PageLayout>
			<div className={styles.header}>
				<h1 className={styles.title}>Settings</h1>
				<h2 className={styles.subtitle}>Manage your profile and daily goals</h2>
			</div>

			<div className={styles.card}>
				{isLoading ? (
					<p className={styles.statusText}>Loading your profile...</p>
				) : loadError || !user ? (
					<>
						<div className={styles.errorBanner}>
							{loadError || 'Could not load your profile.'}
						</div>
						<Button type='button' variant='outline' onClick={logout}>
							Log out
						</Button>
					</>
				) : (
					<SettingsForm
						key={user.id}
						user={user}
						onSave={updateUser}
						onLogout={logout}
					/>
				)}
			</div>
		</PageLayout>
	)
}
