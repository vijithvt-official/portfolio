'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'
import { motion } from 'framer-motion'

const navItems = [
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
    const pathname = usePathname()

    return (
        <nav className="px-6 py-6 border-b border-neutral-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                <Link href="/" className="font-bold text-xl tracking-tight text-neutral-900">
                    Vijith V T
                </Link>
                <div className="flex gap-6 text-sm font-medium">
                    {navItems.map((item) => {
                        const isActive = pathname === item.path
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={clsx(
                                    'transition-colors duration-200',
                                    isActive ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-900'
                                )}
                            >
                                {item.name}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="h-px bg-neutral-900 mt-0.5"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.2 }}
                                    />
                                )}
                            </Link>
                        )
                    })}
                </div>
            </div>
        </nav>
    )
}
