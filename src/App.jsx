import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'

const About = lazy(() => import('./components/About'))
const Education = lazy(() => import('./components/Education'))
const ModelUnitedNations = lazy(() => import('./components/ModelUnitedNations'))
const Experience = lazy(() => import('./components/Experience'))
const Extracurricular = lazy(() => import('./components/Extracurricular'))
const PhotoJournal = lazy(() => import('./components/PhotoJournal'))
const Tech = lazy(() => import('./components/Tech'))
const Works = lazy(() => import('./components/Works'))
const Contact = lazy(() => import('./components/Contact'))
const sectionIds = ['about', 'education', 'model-united-nations', 'work', 'memberships', 'photo-journal', 'skills', 'projects', 'contact']

const LoadedSection = ({ id, Component }) => {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('portfolio:section-ready', { detail: id }))
  }, [id])

  return <Component anchorId={null} />
}

const DeferredSection = ({ id, Component }) => {
  const sectionRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleSectionNavigation = (event) => {
      const targetIndex = sectionIds.indexOf(event.detail)
      if (targetIndex >= sectionIds.indexOf(id)) setShouldLoad(true)
    }
    window.addEventListener('portfolio:load-section', handleSectionNavigation)

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return () => window.removeEventListener('portfolio:load-section', handleSectionNavigation)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setShouldLoad(true)
    }, {
      // Keep mobile downloads focused on the next viewport; desktop can
      // prefetch a little farther ahead without competing with the hero.
      rootMargin: window.matchMedia('(max-width: 639px)').matches ? '160px 0px' : '350px 0px',
    })

    observer.observe(section)
    return () => {
      observer.disconnect()
      window.removeEventListener('portfolio:load-section', handleSectionNavigation)
    }
  }, [id])

  return (
    <div id={id} ref={sectionRef} className="min-h-[55vh] scroll-mt-28">
      {shouldLoad && (
        <Suspense fallback={<div className="min-h-[55vh]" aria-hidden="true" />}>
          <LoadedSection id={id} Component={Component} />
        </Suspense>
      )}
    </div>
  )
}

function App() {
  const loadedSections = useRef(new Set())
  const pendingAnchor = useRef(null)

  useEffect(() => {
    const scrollWhenReady = (id) => {
      const targetIndex = sectionIds.indexOf(id)
      const sectionsToLoad = sectionIds.slice(0, targetIndex + 1)
      if (!sectionsToLoad.every((sectionId) => loadedSections.current.has(sectionId))) return

      pendingAnchor.current = null
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' })
      })
    }

    const loadTargetSection = (id) => {
      if (!sectionIds.includes(id)) return

      pendingAnchor.current = id
      loadedSections.current = new Set(
        sectionIds.filter((sectionId) =>
          document.getElementById(sectionId)?.querySelector('.section-rendering'),
        ),
      )
      window.dispatchEvent(new CustomEvent('portfolio:load-section', { detail: id }))
      scrollWhenReady(id)
    }

    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      const id = link?.getAttribute('href')?.slice(1)
      if (id) loadTargetSection(id)
    }

    const handleSectionReady = (event) => {
      loadedSections.current.add(event.detail)
      if (pendingAnchor.current) scrollWhenReady(pendingAnchor.current)
    }

    document.addEventListener('click', handleAnchorClick)
    window.addEventListener('portfolio:section-ready', handleSectionReady)

    const initialHash = window.location.hash.slice(1)
    if (initialHash) loadTargetSection(initialHash)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      window.removeEventListener('portfolio:section-ready', handleSectionReady)
    }
  }, [])

  return (
    <div id="top" className="relative z-0 min-h-screen overflow-hidden bg-primary text-navy">
      <Navbar />
      <main>
        <Hero />
        <DeferredSection id="about" Component={About} />
        <DeferredSection id="education" Component={Education} />
        <DeferredSection id="model-united-nations" Component={ModelUnitedNations} />
        <DeferredSection id="work" Component={Experience} />
        <DeferredSection id="memberships" Component={Extracurricular} />
        <DeferredSection id="photo-journal" Component={PhotoJournal} />
        <DeferredSection id="skills" Component={Tech} />
        <DeferredSection id="projects" Component={Works} />
        <DeferredSection id="contact" Component={Contact} />
      </main>
      <footer className="mx-auto max-w-7xl px-6 pb-8 pt-2 text-center text-xs tracking-wide text-secondary sm:px-10 lg:px-16">
        © {new Date().getFullYear()} Badr El Ghazaoui. Built with curiosity.
      </footer>
    </div>
  )
}

export default App
