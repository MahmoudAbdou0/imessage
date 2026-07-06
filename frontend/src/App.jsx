import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import "./App.css";

function App() {
  const { isLoaded, user } = useUser();

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">IMESSAGE</p>
          <h1>Clerk authentication is connected</h1>
        </div>
        <div className="auth-actions">
          <SignedOut>
            <SignInButton />
            <SignUpButton />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </header>

      <section className="card">
        <h2>Welcome</h2>
        <p>
          {isLoaded
            ? user
              ? `Signed in as ${user.firstName || user.emailAddresses[0]?.emailAddress}`
              : "Sign in or create an account to access the protected area."
            : "Loading session..."}
        </p>
        <p className="subtle">
          The backend now exposes a protected route at{" "}
          <code>/api/protected</code> and a user route at <code>/api/me</code>.
        </p>
      </section>
    </main>
  );
}

export default App;
