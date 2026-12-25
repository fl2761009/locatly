"use client";

import type { AuthUser } from "@/lib/ports/identity";

interface MapFABProps {
	currentUser: AuthUser | null;
	hasActivePin: boolean;
	onCreate: () => void;
	onDelete: () => void;
	offsetForSheet: boolean;
}

export function MapFAB({
	currentUser,
	hasActivePin,
	onCreate,
	onDelete,
	offsetForSheet,
}: MapFABProps) {
	const pos = offsetForSheet
		? "bottom-[calc(45vh+env(safe-area-inset-bottom))]"
		: "bottom-[calc(4rem+env(safe-area-inset-bottom))]";

	if (!currentUser) {
		return (
			<div
				className={`absolute ${pos} right-4 z-modal max-w-[260px] transition-all`}
			>
				<div className="bg-white/95 backdrop-blur rounded-xl px-4 py-3 shadow-lg text-sm text-neutral-600">
					Войдите в аккаунт, чтобы отметиться на карте
				</div>
			</div>
		);
	}

	if (hasActivePin) {
		return (
			<div className={`absolute ${pos} right-4 z-modal transition-all`}>
				<button
					type="button"
					onClick={onDelete}
					className="btn-danger !rounded-full px-5 shadow-lg"
				>
					🗑 Удалить мою метку
				</button>
			</div>
		);
	}

	return (
		<div className={`absolute ${pos} right-4 z-modal transition-all`}>
			<button
				type="button"
				onClick={onCreate}
				className="btn-primary !rounded-full px-5 shadow-lg"
			>
				📍 Отметиться сегодня
			</button>
		</div>
	);
}
