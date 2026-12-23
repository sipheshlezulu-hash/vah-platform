import type { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'VAH Labs | Local demo', robots: { index: false, follow: false } }
export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <><div style={{background:'#1a2516',color:'#d0ef86',padding:'12px 20px',fontSize:13,display:'flex',flexWrap:'wrap',justifyContent:'space-between',gap:12}}><Link href="/">← VAH Afrika home</Link><span>Local demonstration · Sample data only · No live AI or external actions</span></div>{children}</>
}
