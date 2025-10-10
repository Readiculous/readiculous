import Link from "next/link";
import { BookMarked } from "lucide-react";

import { auth } from "@/server/auth";
import { HydrateClient } from "@/trpc/server";

export default async function Home() {
	const session = await auth();

	return (
		<HydrateClient>
			<main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-purple-600 to-purple-900 text-white">
				<div className="container flex flex-col items-center justify-center gap-12 px-4 py-16">
					<div className="flex items-center gap-4">
						<BookMarked className="h-16 w-16" />
						<h1 className="font-extrabold text-5xl tracking-tight sm:text-[5rem]">
							내 책장을 채워줘
						</h1>
					</div>

					<p className="text-xl text-purple-100 text-center max-w-2xl">
						친구들이 책을 추천해주고 특정일에 한 번에 공개되는 바이럴 웹 서비스
					</p>

					<div className="flex flex-col items-center justify-center gap-4">
						{session ? (
							<>
								<p className="text-center text-xl text-white">
									환영합니다, {session.user?.name}님!
								</p>
								<div className="flex gap-4">
									<Link
										href="/bookshelf/create"
										className="rounded-lg bg-white px-8 py-3 font-semibold text-purple-600 no-underline transition hover:bg-purple-50"
									>
										새 책장 만들기
									</Link>
									<Link
										href="/api/auth/signout"
										className="rounded-lg bg-purple-700 px-8 py-3 font-semibold no-underline transition hover:bg-purple-800"
									>
										로그아웃
									</Link>
								</div>
							</>
						) : (
							<Link
								href="/api/auth/signin"
								className="rounded-lg bg-white px-8 py-3 font-semibold text-purple-600 no-underline transition hover:bg-purple-50"
							>
								시작하기
							</Link>
						)}
					</div>
				</div>
			</main>
		</HydrateClient>
	);
}
