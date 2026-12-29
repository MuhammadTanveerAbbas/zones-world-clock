import { Footer } from "@/components/footer";
import { GlobeIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "About",
	description:
		"Zones World Clock is a free timezone dashboard with a Pomodoro focus timer, built by Muhammad Tanveer Abbas. No account, no backend, all data stays in your browser.",
	alternates: { canonical: "/about" },
	openGraph: {
		title: "About Zones World Clock",
		description:
			"A free timezone dashboard with a Pomodoro focus timer, built by Muhammad Tanveer Abbas.",
		url: "/about",
	},
};

const FACTS = [
	{
		term: "What it is",
		detail:
			"A world clock dashboard that shows the time in several cities at once, with four view modes, a time scrubber, a meeting time finder, and a Pomodoro timer with focus analytics.",
	},
	{
		term: "Who it is for",
		detail:
			"Remote teams, digital nomads, and anyone who works across time zones and wants one glance to tell them what time it is for everyone else.",
	},
	{
		term: "How it works",
		detail:
			"Everything runs in your browser. Times come from the IANA timezone database through the browser's Intl API, and your zones, settings, and focus sessions are saved in local storage.",
	},
	{
		term: "Price",
		detail: "Free. The source is public under the MIT license.",
	},
	{
		term: "Data and privacy",
		detail:
			"No account, no backend, no analytics service. Your data never leaves your device. Clearing site data resets the app.",
	},
] as const;

export default function About() {
	return (
		<div className="flex flex-col h-dvh">
			<nav
				aria-label="Main navigation"
				className="flex items-center justify-between px-3 sm:px-4 py-2 border-b-[3px] border-(--color-border) bg-(--color-surface)"
			>
				<Link
					href="/"
					className="flex items-center gap-2 no-underline text-(--color-foreground) group"
				>
					<Logo size={32} className="shrink-0" />
					<span className="font-sans font-bold text-sm sm:text-base uppercase tracking-tight">
						Zones
					</span>
				</Link>
				<Link
					href="/"
					className="neo-btn font-sans font-semibold text-[10px] uppercase tracking-wide px-3 py-2 border-[2.5px] border-(--color-border) text-(--color-muted-foreground) hover:text-(--color-foreground) hover:bg-(--color-foreground)/5 transition-colors"
				>
					Back to clock
				</Link>
			</nav>

			<div className="flex-1 min-h-0 overflow-y-auto">
				<main className="mx-auto w-full max-w-2xl px-3 sm:px-6 py-6 sm:py-10">
					<h1 className="font-sans font-bold text-xl sm:text-2xl uppercase tracking-tight text-(--color-foreground) flex items-center gap-2">
						<GlobeIcon size={20} className="text-(--color-accent)" />
						About Zones World Clock
					</h1>
					<p className="mt-3 font-sans text-sm text-(--color-muted-foreground) leading-relaxed">
						Zones World Clock is a free timezone dashboard for people who work
						across the world. It shows several cities at once, helps you find a
						meeting hour that works for everyone, and keeps a Pomodoro focus
						timer with simple analytics.
					</p>

					<dl className="mt-6 border-[3px] border-(--color-border) bg-(--color-surface) shadow-[6px_6px_0_0_var(--pixel)] divide-y-[3px] divide-(--color-border)">
						{FACTS.map((fact) => (
							<div key={fact.term} className="p-3 sm:p-4">
								<dt className="font-sans font-semibold text-[9px] uppercase tracking-wide text-(--color-muted-foreground)">
									{fact.term}
								</dt>
								<dd className="mt-1 font-sans text-sm text-(--color-foreground) leading-relaxed">
									{fact.detail}
								</dd>
							</div>
						))}
					</dl>

					<h2 className="mt-8 font-sans font-bold text-base uppercase tracking-wide text-(--color-foreground)">
						Built by
					</h2>
					<p className="mt-2 font-sans text-sm text-(--color-muted-foreground) leading-relaxed">
						Muhammad Tanveer Abbas, a developer building B2B SaaS products.
					</p>
					<ul className="mt-3 flex flex-wrap gap-2 font-sans font-semibold text-[10px] uppercase tracking-wide">
						{[
							{
								href: "https://muhammadtanveerabbas.vercel.app",
								label: "Website",
							},
							{
								href: "https://github.com/muhammadtanveerabbas",
								label: "GitHub",
							},
							{
								href: "https://linkedin.com/in/muhammadtanveerabbas",
								label: "LinkedIn",
							},
							{ href: "https://x.com/m_tanveerabbas", label: "X" },
						].map((link) => (
							<li key={link.label}>
								<a
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="neo-btn inline-block px-2.5 py-1.5 border-[2.5px] border-(--color-border) text-(--color-foreground) hover:bg-(--color-foreground) hover:text-(--color-background) transition-colors"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</main>
			</div>

			<Footer />
		</div>
	);
}
