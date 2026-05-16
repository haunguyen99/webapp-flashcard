"use client";

import { AuthStatus, useAuthUser } from "@/components/auth/auth-status";
import { GoogleSignInButton } from "@/components/auth/google-sign-in";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DeckSetupPanel } from "@/components/home/deck-setup-panel";

export function HomeClient() {
  const user = useAuthUser();

  return (
    <>
      <section className="hero">
        <p className="chip" style={{ width: "fit-content" }}>
          WebApp Flashcard
        </p>
        <h1 className="title">Learn from Google Sheet</h1>
        <p className="muted">
          Flashcard app cho mobile/web. Google login, sync Sheet, học theo
          lịch sử và tự đánh giá.
        </p>
      </section>

      <section className="card stack">
        <AuthStatus />
        <GoogleSignInButton />
        <SignOutButton />
      </section>

      <DeckSetupPanel userId={user?.uid ?? null} deckId={user?.uid ?? "deck"} />

      <DashboardPanel userId={user?.uid ?? null} />

      <section className="card stack">
        <div className="row">
          <div>
            <div className="muted">Session</div>
            <strong>12:34 left</strong>
          </div>
          <div>
            <div className="muted">Progress</div>
            <strong>68%</strong>
          </div>
        </div>
        <div className="card deck-card" style={{ minHeight: 180 }}>
          <div className="muted">Front</div>
          <p style={{ margin: 0 }}>card front text</p>
          <button
            className="secondary-btn"
            style={{ width: "fit-content", justifySelf: "center" }}
          >
            Flip
          </button>
        </div>
        <div className="grid-2">
          <button className="secondary-btn">Easy</button>
          <button className="secondary-btn">Medium</button>
        </div>
        <button className="primary-btn">Hard</button>
      </section>
    </>
  );
}
