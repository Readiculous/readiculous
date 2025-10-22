"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CopyUrlButtonProps = {
	url: string;
};

export function CopyUrlButton({ url }: CopyUrlButtonProps) {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error("Failed to copy URL:", err);
		}
	};

	return (
		<button
			type="button"
			onClick={handleCopy}
			className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A47148] to-[#8B5E34] px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105 hover:shadow-lg"
		>
			{copied ? (
				<>
					<Check className="h-5 w-5" />
					복사 완료!
				</>
			) : (
				<>
					<Copy className="h-5 w-5" />
					URL 복사
				</>
			)}
		</button>
	);
}
