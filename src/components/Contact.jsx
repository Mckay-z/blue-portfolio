import { useState } from 'react'
import { site } from '../data/site'
import Reveal from './Reveal'
import Ticker, { mailto } from './Ticker'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const socials = site.socials.filter((s) => s.url)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the mailto link still works */ }
  }
  const head = 'font-display text-xl font-bold uppercase tracking-wide text-muted'

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="rule" />
      <Reveal className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
        <h2 id="contact-title" className="text-[clamp(3.5rem,13vw,9rem)]">Contact me</h2>
        <p className="mt-6 max-w-xl text-lg text-muted">Have a project in mind? Send an email or call.</p>
      </Reveal>

      <Ticker />

      <div className="rule grid md:grid-cols-3 md:divide-x md:divide-line">
        <div className="p-6 sm:p-8">
          <h3 className={head}>Email</h3>
          <a href={mailto} className="mt-4 block break-all font-display text-3xl font-bold uppercase leading-tight underline-offset-4 hover:underline sm:text-4xl">
            {site.email}
          </a>
          <button type="button" onClick={copy} className="mt-4 rounded-full bg-surface px-4 py-2 text-sm font-semibold hover:bg-line">
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <p className="sr-only" role="status">{copied ? 'Email copied' : ''}</p>
        </div>
        <div className="border-t border-line p-6 sm:p-8 md:border-t-0">
          <h3 className={head}>Phone</h3>
          <a href={`tel:${site.phoneIntl}`} className="mt-4 block font-display text-3xl font-bold uppercase underline-offset-4 hover:underline sm:text-4xl">
            {site.phone}
          </a>
          <p className="mt-2 text-muted">{site.location}</p>
        </div>
        <div className="border-t border-line p-6 sm:p-8 md:border-t-0">
          <h3 className={head}>Socials</h3>
          {socials.length ? (
            <ul className="mt-4 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-display text-2xl font-bold uppercase hover:text-accent-text">
                    {s.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-muted">Links coming soon.</p>
          )}
        </div>
      </div>
    </section>
  )
}
