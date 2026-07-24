import { About } from "./components/About"
import { Academics } from "./components/Academics"
import { Admission } from "./components/Admission"
import { Contact } from "./components/Contact"
import { Events } from "./components/Events"
import { Facilities } from "./components/Facilities"
import { Footer } from "./components/Footer"
import { Gallery } from "./components/Gallery"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Leadership } from "./components/Leadership"
import { MissionVision } from "./components/MissionVision"
import { Notices } from "./components/Notices"
import { Teachers } from "./components/Teachers"

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <MissionVision />
        <Academics />
        <Facilities />
        <Leadership />
        <Teachers />
        <Notices />
        <Admission />
        <Gallery />
        <Events />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
