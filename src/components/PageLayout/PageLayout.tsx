import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
	FiPieChart,
	FiCpu,
	FiTarget,
	FiSettings,
	FiBell,
	FiUser,
	FiMenu
} from 'react-icons/fi'
import { useUser } from '../../hooks/useUser'
import styles from './PageLayout.module.css'

export const PageLayout: React.FC<{ children: React.ReactNode }> = ({
	children
}) => {
	const location = useLocation()
	const { user } = useUser()
	const [isSidebarOpen, setIsSidebarOpen] = useState(true)
	const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)

	const toggleSidebar = () => {
		setIsSidebarOpen(!isSidebarOpen)
	}

	return (
		<div className={styles.layout}>
			<header className={styles.topbar}>
				<div className={styles.logoArea}>
					<button
						type='button'
						className={styles.menuBtn}
						onClick={toggleSidebar}
					>
						<FiMenu />
					</button>
					<h1 className={styles.logo}>BeingFitAI</h1>
				</div>

				<div className={styles.topbarActions}>
					<div className={styles.notificationWrapper}>
						<button
							type='button'
							data-testid='notifications-btn'
							className={styles.actionBtn}
							onClick={() => setIsNotificationsOpen((prev) => !prev)}
						>
							<FiBell className={styles.topIcon} />
							<span>Notifications</span>
						</button>
						{isNotificationsOpen && (
							<div
								className={styles.notificationPopover}
								data-testid='notifications-popover'
							>
								<p className={styles.notificationTitle}>Notifications</p>
								<p className={styles.notificationText}>
									You&apos;re all caught up! Log your meals, water, and workout
									to keep your daily plan updated.
								</p>
							</div>
						)}
					</div>

					<Link to='/settings' className={styles.actionItem}>
						<div className={styles.avatar}>
							<FiUser />
						</div>
						<span data-testid='topbar-user-name'>
							{user?.firstName || 'Profile'}
						</span>
					</Link>
				</div>
			</header>

			<div className={styles.bodyWrapper}>
				<aside
					className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : styles.sidebarClosed}`}
				>
					<nav className={styles.nav}>
						<Link
							to='/home'
							data-testid='nav-dashboard'
							className={location.pathname === '/home' ? styles.active : ''}
						>
							<FiPieChart className={styles.icon} />
							{isSidebarOpen && (
								<span className={styles.linkText}>Dashboard</span>
							)}
						</Link>

						<Link
							to='/food'
							data-testid='nav-nutrition'
							className={location.pathname === '/food' ? styles.active : ''}
						>
							<FiTarget className={styles.icon} />
							{isSidebarOpen && (
								<span className={styles.linkText}>Nutrition</span>
							)}
						</Link>

						<Link
							to='/trainer'
							data-testid='nav-trainer'
							className={location.pathname === '/trainer' ? styles.active : ''}
						>
							<FiCpu className={styles.icon} />
							{isSidebarOpen && (
								<span className={styles.linkText}>AI Trainer</span>
							)}
						</Link>

						<div className={styles.divider}></div>

						<Link
							to='/settings'
							data-testid='nav-settings'
							className={location.pathname === '/settings' ? styles.active : ''}
						>
							<FiSettings className={styles.icon} />
							{isSidebarOpen && (
								<span className={styles.linkText}>Settings</span>
							)}
						</Link>
					</nav>
				</aside>

				<main className={styles.mainContent}>
					<div className={styles.contentContainer}>{children}</div>
				</main>
			</div>
		</div>
	)
}
