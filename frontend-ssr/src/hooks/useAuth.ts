"use client";

import { useCallback, useEffect, useState } from "react";
import {
	computeUserHash,
	loadUsersFromGitHub,
	type UserEntry,
} from "@/lib/auth";

export interface AuthUser {
	username: string;
	displayName: string;
}

const USERS_URL =
	"https://raw.githubusercontent.com/fl2761009/pocketly-1/main/tmp/users.json";

// Для локальной разработки раскомментируйте и замените URL:
// const USERS_URL = 'http://localhost:3000/tmp/users.json';

let cachedUsers: UserEntry[] | null = null;

export function useAuth() {
	const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
	const [isLoadingUsers, setIsLoadingUsers] = useState(false);
	const [usersLoaded, setUsersLoaded] = useState(false);

	// Загрузка пользователей при первом рендере
	useEffect(() => {
		let mounted = true;

		async function load() {
			if (cachedUsers || mounted === false) return;
			setIsLoadingUsers(true);
			try {
				const users = await loadUsersFromGitHub(USERS_URL);
				if (mounted) {
					cachedUsers = users;
					setUsersLoaded(true);
				}
			} catch (err) {
				console.error("[useAuth] Failed to load users:", err);
				if (mounted) setUsersLoaded(true);
			} finally {
				if (mounted) setIsLoadingUsers(false);
			}
		}

		load();

		return () => {
			mounted = false;
		};
	}, []);

	const login = useCallback(
		async (username: string, password: string) => {
			// Ждем загрузки пользователей
			if (!usersLoaded && !isLoadingUsers) {
				try {
					const users = await loadUsersFromGitHub(USERS_URL);
					cachedUsers = users;
					setUsersLoaded(true);
				} catch (err) {
					console.error("[useAuth] Failed to load users:", err);
					throw new Error("Не удалось загрузить пользователей");
				}
			}

			if (!cachedUsers) {
				throw new Error("Пользователи не загружены");
			}

			const hash = await computeUserHash(username, password);
			const match = cachedUsers.find((u) => u.hash === hash);

			if (!match) {
				throw new Error("Неверный логин или пароль");
			}

			setCurrentUser({
				username: match.username,
				displayName: match.displayName,
			});
		},
		[usersLoaded, isLoadingUsers],
	);

	const logout = useCallback(() => {
		setCurrentUser(null);
	}, []);

	return {
		currentUser,
		isLoadingUsers,
		usersLoaded,
		login,
		logout,
	};
}
