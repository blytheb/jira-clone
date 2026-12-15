import "server-only";

import { Client, Account, Storage, Users, Databases } from "node-appwrite";

export async function createAdminClient() {
	const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
	const project = process.env.NEXT_PUBLIC_APPWRITE_PROJECT;
	const key = process.env.NEXT_APPWRITE_KEY;

	console.log("Appwrite configuration:", {
		endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT,
		project: process.env.NEXT_PUBLIC_APPWRITE_PROJECT,
		keyExists: !!process.env.NEXT_APPWRITE_KEY,
		keyLength: process.env.NEXT_APPWRITE_KEY?.length,
	});
	if (!endpoint || !project || !key) {
		throw new Error("Missing Appwrite environment variables");
	}

	const client = new Client()
		.setEndpoint(endpoint)
		.setProject(project)
		.setKey(key);

	return {
		get account() {
			return new Account(client);
		},
	};
}
