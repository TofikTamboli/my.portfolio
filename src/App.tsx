import { ThemeProvider } from './hooks/useTheme'
import PixelMask from './components/PixelMask'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Footer from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <PixelMask />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
      </main>
      <Footer />
    </ThemeProvider>
  )
}
