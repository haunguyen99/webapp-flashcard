import { HomeClient } from "@/components/home/home-client";

export default function HomePage() {
  return (
    <main className="app-shell">
      <div className="phone-frame">
        <div className="screen">
          <HomeClient />
        </div>
      </div>
    </main>
  );
}
