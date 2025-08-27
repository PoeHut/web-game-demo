import { GamesAndMyStatsTab, Navigation } from "../components";

export default function Home() {
  return (
    <>
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 my-4 ">
        <Navigation />
        {/* <LandingPage /> */}
        <GamesAndMyStatsTab />
      </div>
    </>
  );
}
