
import { useState } from "react";

import Navbar from "./components/navbar";
import Hero from "./sections/hero";
import About from "./sections/about";
import Team from "./sections/team";
import Achievement from "./sections/achievement";
import Gallery from "./sections/gallery";
import Join from "./sections/join";
import {InfiniteRibbon} from "./sections/infiniteRibbon";

function App() {
  const [isJoinOpen, setIsJoinOpen] = useState(false);

  return (
    <>
      <Navbar
        onJoinClick={() => setIsJoinOpen(true)}
      />

      <main>
        <Hero />
        <About />
        <Team />
        <Achievement />
        <Gallery />
        <Join />
      </main>

      <InfiniteRibbon />

    </>
  );
}

export default App;
