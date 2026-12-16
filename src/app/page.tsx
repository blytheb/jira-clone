"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useCurrent } from "@/features/auth/api/use-current";
import { useLogout } from "@/features/auth/api/use-logout";
import { UserButton } from "@/features/auth/api/user-button";

export default function Home() {
	const router = useRouter();
	const { data, isLoading } = useCurrent();
	// const { mutate } = useLogout();

	useEffect(() => {
		console.log("Current user:", data);
		console.log("Loading:", isLoading);

		if (!data && !isLoading) {
			console.log("No authenticated user. Redirecting...");
			router.push("/sign-in");
		}
	}, [data, isLoading, router]);
	return (
		<div className="flex gap-4">
			<UserButton />
		</div>
	);
}
