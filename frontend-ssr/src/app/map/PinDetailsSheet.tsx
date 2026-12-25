"use client";

import { useSwipe } from "@/hooks/useSwipe";
import { type GeoPin, timeRemaining } from "@/lib/geo-api";
import type { AuthUser } from "@/lib/ports/identity";

interface PinDetailsSheetProps {
	pin: GeoPin;
	currentUser: AuthUser | null;
	onClose: () => void;
	onReport: () => void;
	onBlock: () => void;
	onDelete: () => void;
}

export function PinDetailsSheet({
	pin,
	currentUser,
	onClose,
	onReport,
	onBlock,
	onDelete,
}: PinDetailsSheetProps) {
	const isOwn = currentUser?.username === pin.username;
	const swipe = useSwipe({ onSwipeDown: onClose });

	return (
		<div
			role="dialog"
			aria-modal="false"
			aria-labelledby="pin-sheet-title"
			className="fixed inset-x-0 bottom-0 z-modal bg-white rounded-t-2xl shadow-2xl
			           max-h-[60dvh] flex flex-col
			           pb-[env(safe-area-inset-bottom)]"
		>
			{/* Drag handle + swipe area */}
			<div {...swipe} className="shrink-0 pt-2 pb-1">
				<div
					className="w-10 h-1 rounded-full bg-neutral-300 mx-auto"
					aria-hidden="true"
				/>
			</div>

			<div className="flex items-start justify-between gap-3 px-4 pb-3">
				<div className="min-w-0">
					<h3 id="pin-sheet-title" className="text-lg font-semibold truncate">
						{pin.displayName}
					</h3>
					<p className="mt-1 text-sm text-neutral-700 break-words">
						{pin.statusText}
					</p>
					<span className="mt-2 inline-block text-xs text-neutral-500">
						⏱ Осталось: {timeRemaining(pin.expiresAt)}
					</span>
				</div>
				<button
					type="button"
					onClick={onClose}
					aria-label="Закрыть"
					className="btn-icon text-xl leading-none shrink-0"
				>
					×
				</button>
			</div>

			<div className="px-4 pb-4 overflow-auto">
				{currentUser && !isOwn && (
					<div className="flex gap-2">
						<button
							type="button"
							className="btn-secondary flex-1 text-sm !bg-amber-100 !text-amber-900 hover:!bg-amber-200"
							onClick={onReport}
						>
							🚩 Пожаловаться
						</button>
						<button
							type="button"
							className="btn-secondary flex-1 text-sm !bg-red-100 !text-red-900 hover:!bg-red-200"
							onClick={onBlock}
						>
							🚫 Заблокировать
						</button>
					</div>
				)}

				{isOwn && (
					<button
						type="button"
						className="btn-danger w-full text-sm"
						onClick={onDelete}
					>
						🗑 Удалить мою метку
					</button>
				)}
			</div>
		</div>
	);
}
