import { Navbar } from "@/components/layout";
import { Features, Hero } from "@/sections";
import type { FunctionComponent } from "react";

const App: FunctionComponent = () => {
  return (
    <main className="w-full p-4">
      <Navbar />
      <Hero />
      <Features />
    </main>
  );
};

export default App;
