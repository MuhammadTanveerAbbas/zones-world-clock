import { SITE } from "./site";

/**
 * One connected JSON-LD graph for the site. Every node has a stable @id so
 * the types reference each other instead of repeating data.
 * Only facts that are visible on the page or true in the code are included.
 */
export function buildStructuredData(): string {
	const base = SITE.url;
	const graph = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				"@id": `${base}/#website`,
				url: `${base}/`,
				name: SITE.name,
				description: SITE.description,
				inLanguage: "en",
				publisher: { "@id": `${base}/#person` },
			},
			{
				"@type": "Person",
				"@id": `${base}/#person`,
				name: SITE.author.name,
				url: SITE.author.url,
				sameAs: [SITE.author.github, SITE.author.linkedin, SITE.author.x],
			},
			{
				"@type": "WebApplication",
				"@id": `${base}/#app`,
				name: SITE.name,
				url: `${base}/`,
				description: SITE.description,
				applicationCategory: "UtilitiesApplication",
				operatingSystem: "Any",
				browserRequirements: "Requires JavaScript",
				isAccessibleForFree: true,
				offers: {
					"@type": "Offer",
					price: "0",
					priceCurrency: "USD",
				},
				author: { "@id": `${base}/#person` },
				isPartOf: { "@id": `${base}/#website` },
			},
		],
	};

	// Escape "<" so the payload can never close the script tag early.
	return JSON.stringify(graph).replace(/</g, "\\u003c");
}
