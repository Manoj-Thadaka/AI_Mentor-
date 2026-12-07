/**
 * The onboarding form (FR-A01, FR-A02, FR-A05 to FR-A08) lives in public/onboarding.html.
 * It reads the roles from GET /api/v1/roles and saves with POST/PUT /api/v1/onboarding/form,
 * using the login token this app keeps in localStorage.
 */
export function OnboardingPage() {
  return (
    <iframe
      title="Onboarding"
      src="/onboarding.html"
      style={{ border: 0, width: "100%", minHeight: "100vh" }}
    />
  );
}
