import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		id: "/",
		name: "Zones World Clock",
		short_name: "Zones",
		description:
			"A personal timezone dashboard for tracking time across the world, with a Pomodoro focus timer and productivity analytics.",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#0a0a0a",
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
	};
}
