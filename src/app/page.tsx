"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useCurrent } from "@/features/auth/api/use-current";
import { useLogout } from "@/features/auth/api/use-logout";
import { Button } from "@/components/ui/button";

export default function Home() {
	const router = useRouter();
	const { data, isLoading } = useCurrent();
	const { mutate } = useLogout();

	useEffect(() => {
		if (!data && !isLoading) {
			router.push("/sign-in");
		}
	}, [data, isLoading, router]);
	return (
		<div className="flex gap-4">
			Only visable to authorized users
			<Button onClick={() => mutate()}>Log out</Button>
			{/* <Input />
			<Select />

			<Button>Primary</Button>
			<Button variant="secondary">Secondary</Button>
			<Button variant="destructive">Destructive</Button>
			<Button variant="ghost">Ghost</Button>
			<Button variant="muted">Muted</Button>

			<Button variant="outline">Outline</Button>
			<Button variant="tertiary">Tertiary</Button> */}
		</div>
	);
}
