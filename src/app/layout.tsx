import { PWARegister } from "@/components/pwa-register";
import { ThemeProvider } from "@/components/theme-provider";
import { GeistMono } from "geist/font/mono";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "flag-icons/css/flag-icons.min.css";
import "./globals.css";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

export const metadata: Metadata = {
	title: "Zones World Clock",
	description:
		"A personal timezone dashboard for tracking time across the world.",
	icons: {
		icon: [{ url: "/Fevicon.webp", type: "image/webp" }],
		apple: [{ url: "/Fevicon.webp", type: "image/webp" }],
	},
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: "Zones",
	},
	other: {
		"mobile-web-app-capable": "yes",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta
					name="theme-color"
					content="#0a0a0a"
					media="(prefers-color-scheme: dark)"
				/>
				<meta
					name="theme-color"
					content="#ffffff"
					media="(prefers-color-scheme: light)"
				/>
				<link rel="icon" href="/Fevicon.webp" type="image/webp" />
				<link rel="apple-touch-icon" href="/Fevicon.webp" />
			</head>
			<body
				className={`${inter.variable} ${GeistMono.variable} font-sans antialiased bg-(--color-background) text-(--color-foreground)`}
			>
				<ThemeProvider>
					{children}
					<PWARegister />
				</ThemeProvider>
			</body>
		</html>
	);
}
