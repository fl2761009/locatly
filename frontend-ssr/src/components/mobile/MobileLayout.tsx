"use client";

import type { ReactNode } from "react";
import { Header } from "@/components/shared/Header";

export function MobileLayout({ children }: { children: ReactNode }) {
	return (
		<div className="mobile-layout">
			<Header />
			<main className="mobile-main">{children}!!!!</main>
			<nav className="mobile-bottom-nav" />
		</div>
	);
}
