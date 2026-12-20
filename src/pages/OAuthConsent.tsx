import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertCircle, LoaderCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

type OAuthClient = {
  name?: string;
  redirect_uri?: string;
  redirect_uris?: string[];
};

type OAuthRedirect = {
  redirect_url?: string;
  redirect_to?: string;
};

type OAuthAuthorization = OAuthRedirect & {
  client?: OAuthClient;
  requested_scopes?: string[];
  granted_scopes?: string[];
  scopes?: string[] | string;
  scope?: string;
};

type OAuthResult<T> = {
  data: T | null;
  error: { message?: string } | null;
};

type OAuthMethods = {
  getAuthorizationDetails: (authorizationId: string) => Promise<OAuthResult<OAuthAuthorization>>;
  approveAuthorization: (authorizationId: string) => Promise<OAuthResult<OAuthRedirect>>;
  denyAuthorization: (authorizationId: string) => Promise<OAuthResult<OAuthRedirect>>;
};

function oauthMethods(): OAuthMethods {
  const auth = supabase.auth as unknown as { oauth?: OAuthMethods };
  if (!auth.oauth) throw new Error("OAuth authorization is unavailable.");
  return auth.oauth;
}

function redirectHost(client?: OAuthClient): string | null {
  const redirectUri = client?.redirect_uri ?? client?.redirect_uris?.[0];
  if (!redirectUri) return null;

  try {
    return new URL(redirectUri).host;
  } catch {
    return null;
  }
}

function scopeLabels(authorization: OAuthAuthorization): string[] {
  const rawScopes =
    authorization.granted_scopes ??
    authorization.requested_scopes ??
    authorization.scopes ??
    authorization.scope ??
    [];
  const scopes = Array.isArray(rawScopes) ? rawScopes : rawScopes.split(/\s+/);

  return [...new Set(scopes.filter(Boolean))].map((scope) => {
    if (scope === "openid") return "Confirm your sign-in";
    if (scope === "profile") return "Share your basic profile";
    if (scope === "email") return "Share your email address";
    return `Additional permission requested: ${scope}`;
  });
}

const OAuthConsent = () => {
  const [searchParams] = useSearchParams();
  const authorizationId = searchParams.get("authorization_id") ?? "";
  const [authorization, setAuthorization] = useState<OAuthAuthorization | null>(null);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"approve" | "deny" | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fail = (message: string) => {
      if (!active) return;
      setError(message);
      setLoading(false);
    };

    const loadAuthorization = async () => {
      if (!authorizationId) {
        fail("This connection request is incomplete.");
        return;
      }

      try {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
        if (sessionError || !sessionData.session) {
          const next = window.location.pathname + window.location.search + window.location.hash;
          window.location.replace(`/admin/login?next=${encodeURIComponent(next)}`);
          return;
        }

        if (!active) return;
        setAccountEmail(sessionData.session.user.email ?? "Signed-in account");

        const { data, error: detailsError } = await oauthMethods().getAuthorizationDetails(authorizationId);
        if (!active) return;
        if (detailsError || !data) {
          fail("This request is invalid or expired. Start the connection again in your assistant.");
          return;
        }

        const immediateRedirect = data.redirect_url ?? data.redirect_to;
        if (immediateRedirect && !data.client) {
          window.location.assign(immediateRedirect);
          return;
        }

        setAuthorization(data);
        setLoading(false);
      } catch {
        fail("The sign-in service could not verify this request. Please try again.");
      }
    };

    void loadAuthorization();
    return () => {
      active = false;
    };
  }, [authorizationId]);

  const decide = async (approve: boolean) => {
    if (!authorizationId || busy) return;
    setBusy(approve ? "approve" : "deny");
    setError(null);

    try {
      const result = approve
        ? await oauthMethods().approveAuthorization(authorizationId)
        : await oauthMethods().denyAuthorization(authorizationId);
      const target = result.data?.redirect_url ?? result.data?.redirect_to;

      if (result.error || !target) {
        setError(
          approve
            ? "The connection could not be approved. Please try again."
            : "The connection could not be cancelled. Please try again.",
        );
        return;
      }

      window.location.assign(target);
    } catch {
      setError(
        approve
          ? "The connection could not be approved. Please try again."
          : "The connection could not be cancelled. Please try again.",
      );
    } finally {
      setBusy(null);
    }
  };

  const clientName = authorization?.client?.name?.trim() || "this assistant";
  const scopes = authorization ? scopeLabels(authorization) : [];
  const clientHost = redirectHost(authorization?.client);

  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground">
      <div className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col justify-center">
        <div className="mb-6 flex items-center gap-3">
          <ShieldCheck className="h-7 w-7 text-primary" aria-hidden="true" />
          <span className="text-sm font-semibold">Samuel Muthui · Portfolio</span>
        </div>

        <Card className="border-border/80">
          <CardHeader className="space-y-3">
            <CardTitle className="text-2xl">Connect {clientName} to portfolio</CardTitle>
            <CardDescription>
              This lets {clientName} use this app as you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {loading ? (
              <div className="flex items-center gap-3 text-sm text-muted-foreground" role="status">
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Checking this connection request…
              </div>
            ) : null}

            {error ? (
              <div className="flex gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-4 text-sm" role="alert">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                <p>{error}</p>
              </div>
            ) : null}

            {authorization ? (
              <>
                <section className="space-y-3" aria-label="Connection details">
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-3 text-sm">
                    <span className="text-muted-foreground">Account</span>
                    <span className="break-all text-right">{accountEmail}</span>
                  </div>
                  {clientHost ? (
                    <div className="flex items-start justify-between gap-4 border-b border-border pb-3 text-sm">
                      <span className="text-muted-foreground">Connected from</span>
                      <span className="break-all text-right">{clientHost}</span>
                    </div>
                  ) : null}
                </section>

                <section className="space-y-3">
                  <h2 className="text-sm font-semibold">Requested access</h2>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>Read published blog posts and articles</li>
                    <li>Read portfolio projects and services</li>
                    <li>Read published testimonials</li>
                    {scopes.length > 0
                      ? scopes.map((scope) => <li key={scope}>{scope}</li>)
                      : <li>Use your signed-in account</li>}
                  </ul>
                </section>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  This does not bypass this app’s permissions or database protections.
                </p>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => void decide(false)}
                    disabled={busy !== null}
                  >
                    {busy === "deny" ? "Cancelling…" : "Cancel connection"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => void decide(true)}
                    disabled={busy !== null}
                  >
                    {busy === "approve" ? "Approving…" : "Approve connection"}
                  </Button>
                </div>
              </>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default OAuthConsent;