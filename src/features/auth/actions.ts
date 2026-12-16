"use server";

import { cookies } from "next/headers";

import { Account, Client } from "node-appwrite";
import { AUTH_COOKIE } from "@/features/auth/constants";

export const getCurrent = async () => {
	try {
		const session = await cookies().get(AUTH_COOKIE);

		const client = new Client()
			.setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
			.setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT!);

		if (!session) return null;

		client.setSession(session.value);
		const account = new Account(client);

		return await account.get();
	} catch (error) {
		console.error("Error fetching current user:", error);
		return null;
	}
};
