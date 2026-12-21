import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthProvider } from "@/components/shared/AuthProvider";
import { LayoutSwitcher } from "@/components/shared/LayoutSwitcher";
import "./globals.css";

export const metadata: Metadata = {
	title: "Pocketly",
	description: "Mini-game to kill time",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="ru">
			<body>
				<AuthProvider>
					<LayoutSwitcher>{children}</LayoutSwitcher>
				</AuthProvider>
			</body>
		</html>
	);
}
