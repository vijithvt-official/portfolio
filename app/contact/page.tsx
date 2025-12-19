import FadeIn from '@/components/fade-in'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Get in touch with Vijith V T for collaboration and opportunities.',
}

export default function Contact() {
    return (
        <div className="px-6 py-20 max-w-5xl mx-auto">
            <FadeIn>
                <h1 className="text-3xl font-bold mb-6">Contact</h1>
                <p className="text-lg text-neutral-700 mb-4">
                    Get in touch with me.
                </p>
                <a href="mailto:email@example.com" className="text-blue-600 hover:underline">
                    email@example.com
                </a>
            </FadeIn>
        </div>
    )
}
