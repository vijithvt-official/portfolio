import { Metadata } from 'next'

export const defaultMetadata: Metadata = {
    title: {
        default: 'Vijith V T | AI / Automation Engineer',
        template: '%s | Vijith V T',
    },
    description: 'Senior Software Engineer, Educator, and AI & Automation Specialist building reliable, human-centered systems.',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://vijith-vt.com', // Placeholder, can be updated later
        siteName: 'Vijith V T',
        title: 'Vijith V T | AI / Automation Engineer',
        description: 'Senior Software Engineer, Educator, and AI & Automation Specialist building reliable, human-centered systems.',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Vijith V T | AI / Automation Engineer',
        description: 'Senior Software Engineer, Educator, and AI & Automation Specialist building reliable, human-centered systems.',
    },
    icons: {
        icon: '/icon.png',
    },
}
