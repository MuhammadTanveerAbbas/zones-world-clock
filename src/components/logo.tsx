import Image from "next/image";

export function Logo({
	size = 24,
	className,
}: { size?: number; className?: string }) {
	return (
		<Image
			src="/Globe Logo.png"
			alt="Zones Globe Logo"
			width={size}
			height={size}
			priority
			className={className}
			style={{ width: size, height: size, objectFit: "contain" }}
		/>
	);
}
