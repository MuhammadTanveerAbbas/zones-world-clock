import { PWARegister } from "@/components/pwa-register";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE } from "@/lib/site";
import { buildStructuredData } from "@/lib/structured-data";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import "flag-icons/css/flag-icons.min.css";
import "./globals.css";

export const metadata: Metadata = {
	metadataBase: new URL(SITE.url),
	title: {
		default: `${SITE.name} | Timezone dashboard with focus timer`,
		template: `%s | ${SITE.name}`,
	},
	description:
		"A personal timezone dashboard for tracking time across the world, with a Pomodoro focus timer, meeting overlap finder and productivity analytics. Free, no account.",
	applicationName: SITE.name,
	authors: [{ name: SITE.author.name, url: SITE.author.url }],
	creator: SITE.author.name,
	publisher: SITE.author.name,
	category: "productivity",
	keywords: [
		"world clock",
		"timezone converter",
		"timezone dashboard",
		"pomodoro timer",
		"focus timer",
		"meeting time finder",
		"productivity",
	],
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		siteName: SITE.name,
		locale: "en_US",
		url: "/",
		title: SITE.name,
		description: SITE.description,
	},
	twitter: {
		card: "summary_large_image",
		site: "@m_tanveerabbas",
		creator: "@m_tanveerabbas",
		title: SITE.name,
		description: SITE.description,
	},
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: SITE.shortName,
	},
	manifest: "/manifest.webmanifest",
	formatDetection: { telephone: false },
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: [
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
	],
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased bg-(--color-background) text-(--color-foreground)`}
			>
				<ThemeProvider>
					{children}
					<PWARegister />
				</ThemeProvider>
				<script
					type="application/ld+json"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is escaped in buildStructuredData
					dangerouslySetInnerHTML={{ __html: buildStructuredData() }}
				/>
			</body>
		</html>
	);
}
