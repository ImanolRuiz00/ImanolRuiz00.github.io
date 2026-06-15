import { useEffect } from 'react'
import { useContent } from '@/store/useLanguage'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { ValueProp } from '@/components/ValueProp'
import { Evidence } from '@/components/Evidence'
import { Projects } from '@/components/Projects'
import { Education } from '@/components/Education'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function App() {
  const { lang } = useContent()

  // Keep the document language in sync for accessibility / SEO.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueProp />
        <Evidence />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
