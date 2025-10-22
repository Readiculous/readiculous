import { BookMarked, Gift, Github, Share2, Sparkles } from "lucide-react";
import Link from "next/link";

import { CopyUrlButton } from "@/components/CopyUrlButton";
import { KakaoShareButton } from "@/components/KakaoShareButton";
import { auth } from "@/server/auth";
import { HydrateClient } from "@/trpc/server";

export default async function Home() {
	const session = await auth();

	return (
		<HydrateClient>
			<main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-[#F8F5F0] to-[#F0EBE5]">
				{/* Hero Section */}
				<section className="px-4 py-12 sm:py-16 lg:py-20">
					<div className="mx-auto max-w-4xl">
						{/* Logo & Title */}
						<div className="flex flex-col items-center gap-4 text-center">
							<div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A47148] to-[#8B5E34] shadow-lg sm:h-20 sm:w-20">
								<BookMarked className="h-8 w-8 text-white sm:h-10 sm:w-10" />
							</div>
							<h1 className="font-extrabold text-4xl text-[#2C2C2C] tracking-tight sm:text-5xl lg:text-6xl">
								조각난 책 이야기
							</h1>
							<p className="max-w-2xl text-[#6D6D6D] text-lg sm:text-xl">
								책 한 권, 메시지 한 조각.
								<br />
								친구들의 조각이 모여 나만의 책장을 만들어줘요
							</p>
						</div>

						{/* CTA Button */}
						<div className="mt-8 flex flex-col items-center gap-4 sm:mt-12">
							{session ? (
								<>
									<p className="text-center text-[#6D6D6D] text-lg">
										환영합니다,{" "}
										<span className="font-semibold text-[#A47148]">
											{session.user?.name}
										</span>
										님!
									</p>
									<div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
										<Link
											href="/bookshelf/create"
											className="rounded-lg bg-gradient-to-r from-[#A47148] to-[#8B5E34] px-8 py-4 text-center font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
										>
											내 책장 만들기
										</Link>
										<Link
											href="/api/auth/signout"
											className="rounded-lg border-2 border-[#A47148] bg-white px-8 py-4 text-center font-semibold text-[#A47148] shadow-md transition hover:bg-[#A47148] hover:text-white hover:shadow-lg"
										>
											로그아웃
										</Link>
									</div>
								</>
							) : (
								<Link
									href="/api/auth/signin"
									className="w-full rounded-lg bg-gradient-to-r from-[#A47148] to-[#8B5E34] px-8 py-4 text-center font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl sm:w-auto"
								>
									내 책장 만들기
								</Link>
							)}
							{!session && (
								<p className="text-[#6D6D6D] text-sm">
									로그인 없이도{" "}
									<Link
										href="#"
										className="font-semibold text-[#A47148] underline"
									>
										예시 책장
									</Link>
									을 체험할 수 있어요
								</p>
							)}
						</div>
					</div>
				</section>

				{/* How It Works Section */}
				<section className="px-4 py-12 sm:py-16 lg:py-20">
					<div className="mx-auto max-w-4xl">
						<h2 className="mb-8 text-center font-bold text-3xl text-[#2C2C2C] sm:mb-12 sm:text-4xl">
							어떻게 사용하나요?
						</h2>

						<div className="grid grid-cols-3 gap-4 sm:gap-8">
							{/* Step 1 */}
							<div className="flex flex-col items-center text-center">
								<div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#A47148] to-[#8B5E34] font-bold text-lg text-white shadow-md sm:mb-4 sm:h-16 sm:w-16 sm:text-2xl">
									1
								</div>
								<div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4A373] to-[#C49E85] shadow-lg transition hover:scale-110 sm:mb-4 sm:h-20 sm:w-20">
									<BookMarked className="h-7 w-7 text-white sm:h-10 sm:w-10" />
								</div>
								<h3 className="mb-1 font-bold text-[#2C2C2C] text-sm sm:mb-2 sm:text-xl">
									책장 생성
								</h3>
								<p className="text-[#6D6D6D] text-xs sm:text-base">
									나만의 책장을 만들고
									<br className="hidden sm:block" />
									<span className="hidden sm:inline"> </span>공개일을 설정하세요
								</p>
							</div>

							{/* Step 2 */}
							<div className="flex flex-col items-center text-center">
								<div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#A47148] to-[#8B5E34] font-bold text-lg text-white shadow-md sm:mb-4 sm:h-16 sm:w-16 sm:text-2xl">
									2
								</div>
								<div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4A373] to-[#C49E85] shadow-lg transition hover:scale-110 sm:mb-4 sm:h-20 sm:w-20">
									<Gift className="h-7 w-7 text-white sm:h-10 sm:w-10" />
								</div>
								<h3 className="mb-1 font-bold text-[#2C2C2C] text-sm sm:mb-2 sm:text-xl">
									추천 받기
								</h3>
								<p className="text-[#6D6D6D] text-xs sm:text-base">
									친구들에게 링크를 공유하고
									<br className="hidden sm:block" />
									<span className="hidden sm:inline"> </span>책 추천을 받으세요
								</p>
							</div>

							{/* Step 3 */}
							<div className="flex flex-col items-center text-center">
								<div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#A47148] to-[#8B5E34] font-bold text-lg text-white shadow-md sm:mb-4 sm:h-16 sm:w-16 sm:text-2xl">
									3
								</div>
								<div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4A373] to-[#C49E85] shadow-lg transition hover:scale-110 sm:mb-4 sm:h-20 sm:w-20">
									<Sparkles className="h-7 w-7 text-white sm:h-10 sm:w-10" />
								</div>
								<h3 className="mb-1 font-bold text-[#2C2C2C] text-sm sm:mb-2 sm:text-xl">
									공개
								</h3>
								<p className="text-[#6D6D6D] text-xs sm:text-base">
									설정한 날짜에
									<br className="hidden sm:block" />
									<span className="hidden sm:inline"> </span>모든 추천이 한 번에
									공개돼요
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* Share Section */}
				<section className="px-4 py-12 sm:py-16 lg:py-20">
					<div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-xl sm:p-12">
						<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#A47148] to-[#8B5E34] shadow-lg">
							<Share2 className="h-8 w-8 text-white" />
						</div>
						<h2 className="mb-4 font-bold text-2xl text-[#2C2C2C] sm:text-3xl">
							친구와 함께 책장을 채워보세요
						</h2>
						<p className="mb-8 text-[#6D6D6D]">
							링크 하나로 친구들의 책 추천을 받고,
							<br />
							특별한 날 함께 열어보세요
						</p>
						<div className="flex flex-wrap items-center justify-center gap-3">
							<KakaoShareButton url="https://storyinpieces.vercel.app/" />
							<CopyUrlButton url="https://storyinpieces.vercel.app/" />
						</div>
					</div>
				</section>

				{/* Footer */}
				<footer className="border-[#E5E5E5] border-t px-4 py-8">
					<div className="mx-auto max-w-4xl">
						<div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
							<div className="text-center text-[#6D6D6D] text-sm sm:text-left">
								<p className="mb-1 font-semibold text-[#2C2C2C]">
									조각난 책 이야기
								</p>
								<p>책 한 권과 메시지 한 조각으로 채워지는 특별한 책장</p>
							</div>
							<div className="flex items-center gap-4">
								<a
									href="https://github.com/taemin-jang"
									target="_blank"
									rel="noopener noreferrer"
									className="text-[#6D6D6D] transition hover:text-[#A47148]"
									aria-label="Taemin Jang's GitHub"
								>
									<Github className="h-6 w-6" />
								</a>
								<a
									href="https://github.com/SNXWXH"
									target="_blank"
									rel="noopener noreferrer"
									className="text-[#6D6D6D] transition hover:text-[#A47148]"
									aria-label="SNXWXH's GitHub"
								>
									<Github className="h-6 w-6" />
								</a>
							</div>
						</div>
						<div className="mt-6 border-[#E5E5E5] border-t pt-6 text-center text-[#6D6D6D] text-sm">
							© 2025 Fill My Bookshelf. All rights reserved.
						</div>
					</div>
				</footer>
			</main>
		</HydrateClient>
	);
}
