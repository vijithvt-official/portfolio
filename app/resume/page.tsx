import FadeIn from '@/components/fade-in'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Resume',
    description: 'Download the professional resume of Vijith V T.',
}

export default function Resume() {
    return (
        <div className="px-6 py-20 max-w-5xl mx-auto">
            <FadeIn>
                <h1 className="text-3xl font-bold mb-6">Resume</h1>
                <p className="mb-4 text-lg text-neutral-700">
                    Download my resume to view my full professional history, skills, and achievements.
                </p>
                <div className="mb-8">
                    <a href="/resume.pdf" className="px-5 py-2 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800" download>
                        Download PDF
                    </a>
                </div>
                <div className="aspect-[8.5/11] w-full max-w-3xl bg-neutral-100 border rounded-lg flex items-center justify-center text-neutral-400">
                    <p>PDF Preview Placeholder</p>
                </div>
            </FadeIn>
        </div>
    )
}
