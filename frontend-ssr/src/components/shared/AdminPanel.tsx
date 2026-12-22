"use client";

import { type FormEvent, useCallback, useEffect, useState } from "react";
import { type AuthUser, createUser, listUsers } from "@/lib/auth";
import { useAuthContext } from "./AuthProvider";

export function AdminPanel() {
	const { isAdmin, currentUser } = useAuthContext();
	const [users, setUsers] = useState<AuthUser[] | null>(null);
	const [loadingList, setLoadingList] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState<string | null>(null);

	const [username, setUsername] = useState("");
	const [displayName, setDisplayName] = useState("");
	const [password, setPassword] = useState("");
	const [role, setRole] = useState<"user" | "admin">("user");

	const refreshUsers = useCallback(async () => {
		try {
			setLoadingList(true);
			const list = await listUsers();
			setUsers(list);
		} catch (e) {
			setError((e as Error).message);
		} finally {
			setLoadingList(false);
		}
	}, []);

	useEffect(() => {
		if (isAdmin) refreshUsers();
	}, [isAdmin, refreshUsers]);

	if (!isAdmin) {
		return (
			<p role="alert" className="text-red-600">
				Доступ только для администраторов.
			</p>
		);
	}

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		setError(null);
		setSuccess(null);
		setSubmitting(true);
		try {
			await createUser({
				username: username.trim(),
				displayName: displayName.trim() || undefined,
				password,
				role,
			});
			setSuccess(`Пользователь «${username}» создан`);
			setUsername("");
			setDisplayName("");
			setPassword("");
			setRole("user");
			await refreshUsers();
		} catch (err) {
			setError((err as Error).message);
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<div className="grid gap-5">
			<p className="text-xs text-neutral-500">
				Вы вошли как <b>{currentUser?.username}</b>
			</p>

			<form onSubmit={onSubmit} className="grid gap-3">
				<div>
					<label htmlFor="admin-username" className="label">
						Логин
					</label>
					<input
						id="admin-username"
						className="input"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						pattern="[a-zA-Z0-9_.\-]{3,32}"
						required
						autoComplete="off"
						disabled={submitting}
					/>
				</div>
				<div>
					<label htmlFor="admin-display" className="label">
						Отображаемое имя
					</label>
					<input
						id="admin-display"
						className="input"
						value={displayName}
						onChange={(e) => setDisplayName(e.target.value)}
						autoComplete="off"
						disabled={submitting}
					/>
				</div>
				<div>
					<label htmlFor="admin-password" className="label">
						Пароль
					</label>
					<input
						id="admin-password"
						type="password"
						className="input"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						minLength={6}
						required
						autoComplete="new-password"
						disabled={submitting}
					/>
				</div>
				<div>
					<label htmlFor="admin-role" className="label">
						Роль
					</label>
					<select
						id="admin-role"
						className="input"
						value={role}
						onChange={(e) => setRole(e.target.value as "user" | "admin")}
						disabled={submitting}
					>
						<option value="user">user</option>
						<option value="admin">admin</option>
					</select>
				</div>
				<button type="submit" className="btn-primary" disabled={submitting}>
					{submitting ? "Сохраняем…" : "Добавить пользователя"}
				</button>
			</form>

			{error && (
				<p role="alert" className="text-sm text-red-600">
					Ошибка: {error}
				</p>
			)}
			{success && (
				<p role="status" className="text-sm text-green-700">
					{success}
				</p>
			)}

			<hr className="border-neutral-200" />

			<div className="flex items-center justify-between">
				<h3 className="text-sm font-semibold text-neutral-700">Пользователи</h3>
				<button
					type="button"
					onClick={refreshUsers}
					disabled={loadingList}
					className="btn-ghost px-3 text-sm"
				>
					{loadingList ? "Загрузка…" : "Обновить"}
				</button>
			</div>

			{users && users.length > 0 && (
				<ul className="rounded-xl border border-neutral-200 divide-y divide-neutral-200 overflow-hidden">
					{users.map((u) => (
						<li
							key={u.username}
							className="flex items-center justify-between gap-3 px-3 py-2.5"
						>
							<div className="min-w-0">
								<p className="font-medium truncate">{u.username}</p>
								<p className="text-xs text-neutral-500 truncate">
									{u.displayName}
								</p>
							</div>
							<span className="shrink-0 text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
								{u.role}
							</span>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
