import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { defaultMetadata } from '@/lib/seo'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = defaultMetadata

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-neutral-50 text-neutral-900`}>
                <Navbar />
                <main className="min-h-screen">{children}</main>
                <Footer />
            </body>
        </html>
    )
}
