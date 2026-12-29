import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
	size?: number;
};

function base({ size = 16, ...rest }: IconProps) {
	return {
		width: size,
		height: size,
		viewBox: "0 0 24 24" as const,
		fill: "none" as const,
		stroke: "currentColor",
		strokeWidth: 2.5,
		strokeLinecap: "square" as const,
		strokeLinejoin: "miter" as const,
		xmlns: "http://www.w3.org/2000/svg",
		"aria-hidden": true,
		...rest,
	};
}

export function StackIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="3" y="3" width="18" height="4" fill="currentColor" />
			<rect x="3" y="10" width="18" height="4" fill="currentColor" />
			<rect x="3" y="17" width="18" height="4" fill="currentColor" />
		</svg>
	);
}

export function ListIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="5" cy="5" r="1.5" fill="currentColor" />
			<line x1="10" y1="5" x2="21" y2="5" />
			<circle cx="5" cy="12" r="1.5" fill="currentColor" />
			<line x1="10" y1="12" x2="21" y2="12" />
			<circle cx="5" cy="19" r="1.5" fill="currentColor" />
			<line x1="10" y1="19" x2="21" y2="19" />
		</svg>
	);
}

export function GridIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="3" y="3" width="8" height="8" fill="currentColor" />
			<rect x="13" y="3" width="8" height="8" fill="currentColor" />
			<rect x="3" y="13" width="8" height="8" fill="currentColor" />
			<rect x="13" y="13" width="8" height="8" fill="currentColor" />
		</svg>
	);
}

export function CompactIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<line x1="3" y1="6" x2="21" y2="6" />
			<line x1="6" y1="12" x2="18" y2="12" />
			<line x1="3" y1="18" x2="21" y2="18" />
		</svg>
	);
}

export function PlusIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<line x1="12" y1="4" x2="12" y2="20" />
			<line x1="4" y1="12" x2="20" y2="12" />
		</svg>
	);
}

export function CloseIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<line x1="5" y1="5" x2="19" y2="19" />
			<line x1="19" y1="5" x2="5" y2="19" />
		</svg>
	);
}

export function SearchIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="10" cy="10" r="7" />
			<line x1="15.5" y1="15.5" x2="21" y2="21" />
		</svg>
	);
}

export function DownloadIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<line x1="12" y1="3" x2="12" y2="15" />
			<polyline points="7,11 12,16 17,11" />
			<line x1="4" y1="21" x2="20" y2="21" />
		</svg>
	);
}

export function GlobeIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="12" r="9" />
			<ellipse cx="12" cy="12" rx="4" ry="9" />
			<line x1="3" y1="12" x2="21" y2="12" />
		</svg>
	);
}

export function ClockIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="12" r="9" />
			<polyline points="12,6 12,12 16,14" />
		</svg>
	);
}

export function StopwatchIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="13" r="8" />
			<line x1="12" y1="9" x2="12" y2="13" />
			<line x1="12" y1="13" x2="15" y2="13" />
			<line x1="10" y1="2" x2="14" y2="2" />
			<line x1="12" y1="2" x2="12" y2="5" />
		</svg>
	);
}

export function PlayIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<polygon points="6,4 20,12 6,20" fill="currentColor" />
		</svg>
	);
}

export function PauseIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="6" y="4" width="4" height="16" fill="currentColor" />
			<rect x="14" y="4" width="4" height="16" fill="currentColor" />
		</svg>
	);
}

export function ResetIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M4 12 A8 8 0 1 1 6 18" />
			<polyline points="2,10 4,14 8,12" />
		</svg>
	);
}

export function SkipIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="4" y="4" width="3" height="16" fill="currentColor" />
			<polygon points="10,4 21,12 10,20" fill="currentColor" />
		</svg>
	);
}

export function ChartIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="3" y="14" width="4" height="7" fill="currentColor" />
			<rect x="10" y="8" width="4" height="13" fill="currentColor" />
			<rect x="17" y="3" width="4" height="18" fill="currentColor" />
		</svg>
	);
}

export function SunIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="12" r="4" />
			<line x1="12" y1="2" x2="12" y2="5" />
			<line x1="12" y1="19" x2="12" y2="22" />
			<line x1="2" y1="12" x2="5" y2="12" />
			<line x1="19" y1="12" x2="22" y2="12" />
			<line x1="4.93" y1="4.93" x2="6.76" y2="6.76" />
			<line x1="17.24" y1="17.24" x2="19.07" y2="19.07" />
			<line x1="4.93" y1="19.07" x2="6.76" y2="17.24" />
			<line x1="17.24" y1="6.76" x2="19.07" y2="4.93" />
		</svg>
	);
}

export function MoonIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
		</svg>
	);
}

export function SparkleIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path
				d="M12 2 L13.5 9 L20 10.5 L13.5 12 L12 19 L10.5 12 L4 10.5 L10.5 9 Z"
				fill="currentColor"
			/>
		</svg>
	);
}

export function SparkleOffIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M12 2 L13.5 9 L20 10.5 L13.5 12 L12 19 L10.5 12 L4 10.5 L10.5 9 Z" />
		</svg>
	);
}

export function WarningIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M12 3 L22 21 L2 21 Z" />
			<line x1="12" y1="10" x2="12" y2="14" />
			<rect x="11" y="16" width="2" height="2" fill="currentColor" />
		</svg>
	);
}

export function SettingsIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="12" r="3" />
			<path d="M12 1 L12 4 M12 20 L12 23 M1 12 L4 12 M20 12 L23 12 M4.22 4.22 L6.34 6.34 M17.66 17.66 L19.78 19.78 M4.22 19.78 L6.34 17.66 M17.66 6.34 L19.78 4.22" />
		</svg>
	);
}

export function FocusIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M3 7 L3 3 L7 3" />
			<path d="M17 3 L21 3 L21 7" />
			<path d="M21 17 L21 21 L17 21" />
			<path d="M7 21 L3 21 L3 17" />
		</svg>
	);
}

export function ShortBreakIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="4" y="4" width="16" height="16" />
			<path d="M8 8 L8 16 M8 12 L12 12 M12 10 L12 16 M12 16 L16 16 M16 8 L16 16" />
		</svg>
	);
}

export function CustomIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="3" y="3" width="18" height="12" />
			<polyline points="3,15 8,15 8,21 3,21" />
		</svg>
	);
}

export function CmdIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="4" y="4" width="16" height="16" />
			<circle cx="9" cy="9" r="1" fill="currentColor" />
			<circle cx="15" cy="9" r="1" fill="currentColor" />
			<circle cx="9" cy="15" r="1" fill="currentColor" />
			<circle cx="15" cy="15" r="1" fill="currentColor" />
		</svg>
	);
}

export function DashboardIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect x="3" y="3" width="8" height="8" fill="currentColor" />
			<rect x="13" y="3" width="8" height="8" fill="currentColor" />
			<rect x="3" y="13" width="8" height="8" />
			<rect x="13" y="13" width="8" height="8" fill="currentColor" />
		</svg>
	);
}

export function DstIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="12" r="9" />
			<polyline points="12,6 12,12 16,14" />
		</svg>
	);
}

export function MenuIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<line x1="4" y1="6" x2="20" y2="6" />
			<line x1="4" y1="12" x2="20" y2="12" />
			<line x1="4" y1="18" x2="20" y2="18" />
		</svg>
	);
}

export function SocialLinkedInIcon(props: IconProps) {
	return (
		<svg {...base(props)} viewBox="0 0 24 24" fill="currentColor" stroke="none">
			<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
		</svg>
	);
}

export function SocialGitHubIcon(props: IconProps) {
	return (
		<svg {...base(props)} viewBox="0 0 24 24" fill="currentColor" stroke="none">
			<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.333-.54-1.66.105-3.44 0 0 1.005-.322 3.3 1.23.96-.267 2-.4 3.04-.4 1.04 0 2.135.135 3.045.4 2.25-1.552 3.285-1.23 3.285-1.23.645 1.78.24 3.11.105 3.44.77.84 1.235 1.91 1.235 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
		</svg>
	);
}

export function SocialWebsiteIcon(props: IconProps) {
	return (
		<svg
			{...base(props)}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="12" cy="12" r="10" />
			<path d="M2 12h20" />
			<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
		</svg>
	);
}

export function SocialXIcon(props: IconProps) {
	return (
		<svg {...base(props)} viewBox="0 0 24 24" fill="currentColor" stroke="none">
			<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
		</svg>
	);
}
