import { useTranslation } from 'react-i18next'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import BackgroundFX from '@/components/ui/BackgroundFX'
import CursorGlow from '@/components/ui/CursorGlow'
import ScrollProgress from '@/components/ui/ScrollProgress'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import Home from '@/pages/Home'

export default function App() {
  const { t } = useTranslation()
  useSmoothScroll()

  return (
    <>
      <a href="#main" className="skip-link">
        {t('a11y.skip')}
      </a>
      <BackgroundFX />
      <CursorGlow />
      <ScrollProgress />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Header />
        <main id="main">
          <Home />
        </main>
        <Footer />
      </div>
    </>
  )
}
