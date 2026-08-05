import { SignUp } from "@clerk/nextjs";

type SignUpPageProps = {
  searchParams: Promise<{ redirect_url?: string }>;
};

function safeRedirectUrl(value: string | undefined, fallback: string) {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  return value;
}

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const params = await searchParams;
  const redirectUrl = safeRedirectUrl(params.redirect_url, "/dashboard");

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-10">
      <SignUp
        fallbackRedirectUrl={redirectUrl}
        forceRedirectUrl={redirectUrl}
        signInUrl={
          redirectUrl.startsWith("/v1")
            ? `/sign-in?redirect_url=${encodeURIComponent(redirectUrl)}`
            : "/sign-in"
        }
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-soft",
          },
        }}
      />
    </main>
  );
}
