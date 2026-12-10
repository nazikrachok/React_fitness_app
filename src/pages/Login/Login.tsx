import React, { useState } from 'react'
import { InputField } from '../../components/InputField/InputField'
import { Button } from '../../components/Button/Button'
import styles from './Login.module.css'
import { useAuth } from '../../hooks/useAuth.ts'

export const Login: React.FC = () => {
	const { login, signup, clearError, isLoading, error } = useAuth()
	const [isSignup, setIsSignup] = useState(false)
	const [firstName, setFirstName] = useState('')
	const [lastName, setLastName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (isSignup) {
			signup({ email, password, firstName, lastName })
		} else {
			login(email, password)
		}
	}

	const toggleMode = () => {
		setIsSignup((prev) => !prev)
		clearError()
	}

	return (
		<div className={styles.container}>
			<div className={styles.formBox}>
				<div className={styles.modeTabs}>
					<button
						type='button'
						data-testid='tab-signin'
						className={`${styles.modeTab} ${!isSignup ? styles.activeTab : ''}`}
						onClick={() => {
							if (isSignup) toggleMode()
						}}
					>
						Sign In
					</button>
					<button
						type='button'
						data-testid='tab-signup'
						className={`${styles.modeTab} ${isSignup ? styles.activeTab : ''}`}
						onClick={() => {
							if (!isSignup) toggleMode()
						}}
					>
						Sign Up
					</button>
				</div>

				<h1 className={styles.title}>
					{isSignup ? 'Create your FitAI account' : 'Sign in to FitAI'}
				</h1>
				<p className={styles.subtitle}>
					{isSignup
						? 'Start tracking your nutrition and workouts.'
						: 'Welcome back. Continue your health plan.'}
				</p>

				<form onSubmit={handleSubmit}>
					{error && (
						<div className={styles.errorBox} data-testid='auth-error'>
							{error}
						</div>
					)}
					{isSignup && (
						<div className={styles.nameRow}>
							<InputField
								label='First name'
								type='text'
								placeholder='Nazar'
								data-testid='input-first-name'
								value={firstName}
								required
								onChange={(e) => setFirstName(e.target.value)}
							/>
							<InputField
								label='Last name'
								type='text'
								placeholder='Rak'
								data-testid='input-last-name'
								value={lastName}
								required
								onChange={(e) => setLastName(e.target.value)}
							/>
						</div>
					)}
					<InputField
						label='Email address'
						type='email'
						placeholder='nazar@example.com'
						data-testid='input-email'
						value={email}
						required
						onChange={(e) => setEmail(e.target.value)}
					/>
					<InputField
						label='Password'
						type='password'
						placeholder='••••••••'
						data-testid='input-password'
						value={password}
						required
						onChange={(e) => setPassword(e.target.value)}
					/>
					<Button
						type='submit'
						variant='primary'
						data-testid='auth-submit-btn'
						disabled={isLoading}
					>
						{isLoading
							? isSignup
								? 'Creating account...'
								: 'Logging in...'
							: isSignup
								? 'Sign up'
								: 'Log in'}
					</Button>
				</form>

				<p className={styles.switchText}>
					{isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
					<button
						type='button'
						data-testid='auth-switch-btn'
						className={styles.switchBtn}
						onClick={toggleMode}
					>
						{isSignup ? 'Sign in' : 'Sign up'}
					</button>
				</p>
			</div>
		</div>
	)
}
