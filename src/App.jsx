import { site } from './data/site'
import { Router, useRouter } from './router'
import Header from './components/Header'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail, { NotFound } from './pages/ProjectDetail'

function Routes() {
  const { path } = useRouter()
  if (path === '/') return <Home />
  if (path === '/projects') return <Projects />
  const m = path.match(/^\/projects\/([^/]+)$/)
  if (m) return <ProjectDetail key={m[1]} slug={decodeURIComponent(m[1])} />
  return <NotFound />
}

export default function App() {
  return (
    <Router>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-pill focus:px-4 focus:py-2 focus:text-on-pill">
        Skip to content
      </a>
      <Header />
      <main id="main" className="frame">
        <Routes />
      </main>
      <footer className="frame">
        <div className="rule px-5 py-6 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} {site.name}
        </div>
      </footer>
      <ScrollToTop />
    </Router>
  )
}
