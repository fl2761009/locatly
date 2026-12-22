"use client";

import { type FormEvent, useState } from "react";
import { useAuthContext } from "./AuthProvider";
import { Dialog } from "./Dialog";

export function LoginModal({ onClose }: { onClose: () => void }) {
	const { login, isLoading } = useAuthContext();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		setError(null);
		try {
			await login(username, password);
			onClose();
		} catch (err) {
			setError((err as Error).message);
		}
	}

	return (
		<Dialog open onClose={onClose} title="Вход">
			<form onSubmit={onSubmit} className="grid gap-4">
				<div>
					<label htmlFor="login-username" className="label">
						Логин
					</label>
					<input
						id="login-username"
						className="input"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						autoComplete="username"
						required
						autoFocus
					/>
				</div>
				<div>
					<label htmlFor="login-password" className="label">
						Пароль
					</label>
					<input
						id="login-password"
						type="password"
						className="input"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						autoComplete="current-password"
						required
					/>
				</div>
				{error && (
					<p role="alert" className="text-sm text-red-600">
						{error}
					</p>
				)}
				<div className="flex justify-end gap-2 pt-1">
					<button type="button" onClick={onClose} className="btn-secondary">
						Отмена
					</button>
					<button type="submit" disabled={isLoading} className="btn-primary">
						{isLoading ? "…" : "Войти"}
					</button>
				</div>
			</form>
		</Dialog>
	);
}
