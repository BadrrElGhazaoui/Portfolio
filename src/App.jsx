import React, { Suspense, lazy } from 'react'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { Hero, Navbar } from './components'

const About = lazy(() => import('./components/About'))
const Education = lazy(() => import('./components/Education'))
const Experience = lazy(() => import('./components/Experience'))
const Extracurricular = lazy(() => import('./components/Extracurricular'))
const Tech = lazy(() => import('./components/Tech'))
const Works = lazy(() => import('./components/Works'))
const Contact = lazy(() => import('./components/Contact'))

function App() {
  return (
    <BrowserRouter>
      <div id="top" className="relative z-0 min-h-screen overflow-hidden bg-primary text-navy">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={null}>
            <About />
            <Education />
            <Experience />
            <Extracurricular />
            <Tech />
            <Works />
            <Contact />
          </Suspense>
        </main>
        <footer className="mx-auto max-w-7xl px-6 pb-8 pt-2 text-center text-xs tracking-wide text-secondary sm:px-10 lg:px-16">
          © {new Date().getFullYear()} Badr El Ghazaoui. Built with curiosity.
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
