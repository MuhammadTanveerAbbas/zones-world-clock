import { SITE } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();
	return [
		{
			url: `${SITE.url}/`,
			lastModified,
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${SITE.url}/about`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.5,
		},
	];
}
