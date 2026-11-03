import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Zones World Clock",
		short_name: "Zones",
		description:
			"A premium timezone dashboard with Pomodoro timer and productivity analytics.",
		start_url: "/",
		display: "standalone",
		background_color: "#ffffff",
		theme_color: "#0a0a0a",
		orientation: "portrait-primary",
		categories: ["productivity", "utilities"],
		icons: [
			{
				src: "/Fevicon.webp",
				sizes: "any",
				type: "image/webp",
				purpose: "any",
			},
			{
				src: "/Fevicon.webp",
				sizes: "any",
				type: "image/webp",
				purpose: "maskable",
			},
		],
		screenshots: [],
	};
}
