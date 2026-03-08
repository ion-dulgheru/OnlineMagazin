import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import LoginClient from "../oAuth";

export default async function LoginPage({
    searchParams,
}: {
    searchParams?: Promise<{ callbackUrl?: string }>;
}) {

    const params = await searchParams;
    const callbackUrl = params?.callbackUrl || "/";

    const session = await auth();
    if (session) {
        redirect(callbackUrl);
    }

    return <LoginClient />;
}