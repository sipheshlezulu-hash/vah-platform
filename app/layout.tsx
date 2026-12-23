import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VAH Afrika | Creativity, Culture & Technology',
  description: 'VAH Afrika connects emerging African creators, entrepreneurs and technology through Homecoming, Opportunity Hub and VAH Labs.',
  icons: { icon: '/icon.svg' },
}
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#101612' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>
}
