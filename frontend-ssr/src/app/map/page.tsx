"use client";

import { useAuthContext } from "@/components/shared/AuthProvider";
import { MapAuthGate } from "./MapAuthGate";
import { MapContent } from "./MapContent";

export default function MapPage() {
	const { currentUser, isLoading } = useAuthContext();

	if (isLoading) {
		return (
			<div
				role="status"
				aria-live="polite"
				className="h-full grid place-items-center text-neutral-500"
			>
				Загрузка…
			</div>
		);
	}

	if (!currentUser) {
		return <MapAuthGate />;
	}

	return <MapContent />;
}
