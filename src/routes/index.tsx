import { createFileRoute } from "@tanstack/react-router";
import { AppProvider, useApp } from "@/lib/app-state";
import { AuthScreen } from "@/components/AuthScreen";
import { HomeScreen } from "@/components/HomeScreen";
import { ExploreScreen } from "@/components/ExploreScreen";
import { DetailScreen } from "@/components/DetailScreen";
import { FestivalsScreen } from "@/components/FestivalsScreen";
import { FavoritesScreen } from "@/components/FavoritesScreen";
import { HeritageScreen } from "@/components/HeritageScreen";
import { DistrictsScreen } from "@/components/DistrictsScreen";
import { DistrictPlacesScreen } from "@/components/DistrictPlacesScreen";
import { PlaceDetailScreen } from "@/components/PlaceDetailScreen";
import { AboutAndhraScreen } from "@/components/AboutAndhraScreen";
import { BottomNav } from "@/components/BottomNav";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Unseen Andhra — Hidden Cultural & Scenic Landscapes" },
      {
        name: "description",
        content:
          "Discover hidden temples, misty hills, ancient forts, sacred jatharas and tribal trails of Andhra Pradesh on Unseen Andhra.",
      },
      { property: "og:title", content: "Unseen Andhra — Hidden Cultural & Scenic Landscapes" },
      {
        property: "og:description",
        content:
          "A digital pilgrimage through Andhra's under-explored heritage, eco and spiritual destinations.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}

function Shell() {
  const { screen } = useApp();

  if (screen === "auth") return <AuthScreen />;

  const isHome = screen === "home";

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <TopNav />
      <main
        className={`flex-1 animate-float-up ${
          isHome ? "w-full" : "mx-auto w-full max-w-7xl md:px-5"
        }`}
      >
        {screen === "home" && <HomeScreen />}
        {screen === "explore" && <ExploreScreen />}
        {screen === "detail" && <DetailScreen />}
        {screen === "festivals" && <FestivalsScreen />}
        {screen === "favorites" && <FavoritesScreen />}
        {screen === "heritage" && <HeritageScreen />}
        {screen === "districts" && <DistrictsScreen />}
        {screen === "district" && <DistrictPlacesScreen />}
        {screen === "place" && <PlaceDetailScreen />}
        {screen === "about-andhra" && <AboutAndhraScreen />}
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
