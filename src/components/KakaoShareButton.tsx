"use client";

import type { KakaoShareButtonProps } from "@/types";
import { useEffect } from "react";

export function KakaoShareButton({
	url,
	title = "조각난 책 이야기",
	description = "책 한 권, 메시지 한 조각. 친구들의 추천이 모여 특별한 날 한 번에 공개됩니다",
}: KakaoShareButtonProps) {
	useEffect(() => {
		// Kakao SDK 로드 확인 및 초기화
		const initKakao = () => {
			const kakaoKey = process.env.NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY;
			if (window.Kakao && !window.Kakao.isInitialized() && kakaoKey) {
				window.Kakao.init(kakaoKey);
			}
		};

		// SDK가 이미 로드되어 있으면 초기화
		if (window.Kakao) initKakao();
		else {
			// SDK 로드를 위한 스크립트 태그 추가
			const script = document.createElement("script");
			script.src = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.6/kakao.min.js";
			script.integrity =
				"sha384-WAtVcQYcmTO/N+C1N+1m6Gp8qxh+3NlnP7X1U7qP6P5dQY/MsRBNTh+e1ahJrkEm";
			script.crossOrigin = "anonymous";
			script.async = true;
			script.onload = initKakao;
			document.head.appendChild(script);

			return () => {
				document.head.removeChild(script);
			};
		}
	}, []);

	const handleKakaoShare = () => {
		if (!window.Kakao) {
			alert(
				"카카오톡 공유 기능을 불러오는 중입니다. 잠시 후 다시 시도해주세요.",
			);
			return;
		}

		window.Kakao.Share.sendDefault({
			objectType: "feed",
			content: {
				title: title,
				description: description,
				imageUrl: "https://storyinpieces.vercel.app/og-image.png", // OG 이미지 URL (추후 변경)
				link: {
					mobileWebUrl: url,
					webUrl: url,
				},
			},
			buttons: [
				{
					title: "책장 보러가기",
					link: {
						mobileWebUrl: url,
						webUrl: url,
					},
				},
			],
		});
	};

	return (
		<button
			type="button"
			onClick={handleKakaoShare}
			className="flex items-center gap-2 rounded-lg bg-[#FEE500] px-6 py-3 font-semibold text-[#000000] shadow-md transition hover:scale-105 hover:bg-[#FDD835] hover:shadow-lg"
		>
			카카오톡 공유
		</button>
	);
}
