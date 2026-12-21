"use client";

import type { ReactNode } from "react";
import { Header } from "@/components/shared/Header";

export function WebLayout({ children }: { children: ReactNode }) {
	return (
		<div className="web-layout">
			<Header />
			<main className="web-main">{children}</main>
		</div>
	);
}
