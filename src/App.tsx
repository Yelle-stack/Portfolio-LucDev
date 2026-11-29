import About from "./components/About"
import Experiences from "./components/Experiences"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-base-100/80 backdrop-blur px-5 md:px-[15%]">
        <Navbar />
      </header>

      <main>
        <div className="p-5 md:px-[15%]">
          <Home />
        </div>

        <About />

        <div className="p-5 md:px-[15%]">
          <Experiences />
          <Projects />
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  )
}
