import FadeIn from '@/components/fade-in'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'About',
    description: 'Learn about Vijith V T, a Senior Software Engineer and Educator specializing in AI and Automation.',
}

export default function About() {
    return (
        <div className="px-6 py-20 max-w-5xl mx-auto">
            <FadeIn>
                <h1 className="text-3xl font-bold mb-6">About Me</h1>
                <div className="space-y-6 text-lg text-neutral-700">
                    <p>
                        I am an AI & Automation Engineer focused on designing and building human-centered systems.
                        My expertise lies in integrating artificial intelligence with robust automation frameworks to solve complex engineering challenges.
                    </p>
                    <p>
                        With a background in software engineering and education, I approach system design with a focus on scalability, maintainability, and user impact.
                        I have led initiatives to improve automation coverage and have mentored hundreds of engineers in Python, GenAI, and MLOps.
                    </p>
                    <p>
                        Beyond my core engineering role, I have experience in leadership and system-building through my work as a faculty member and as the founder of a music academy,
                        where I developed curricula and managed large-scale student operations.
                    </p>
                </div>
            </FadeIn>
        </div>
    )
}
