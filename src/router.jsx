import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// A tiny History API router, so the site needs no extra dependency.
// Static hosts must send every path to index.html (netlify.toml and vercel.json already do).

const RouterContext = createContext(null)
const read = () => ({ path: window.location.pathname.replace(/\/+$/, '') || '/', hash: window.location.hash })

export function Router({ children }) {
  const [loc, setLoc] = useState(read)

  useEffect(() => {
    const onPop = () => setLoc(read())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // New page: scroll to its #hash if it has one, otherwise to the top
  useEffect(() => {
    if (loc.hash) requestAnimationFrame(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView())
    else window.scrollTo(0, 0)
  }, [loc])

  const navigate = useCallback((to) => {
    window.history.pushState(null, '', to)
    setLoc(read())
  }, [])

  const value = useMemo(() => ({ ...loc, navigate }), [loc, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

export function Link({ to, onClick, ...rest }) {
  const { navigate } = useRouter()
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.currentTarget.target) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    />
  )
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}
