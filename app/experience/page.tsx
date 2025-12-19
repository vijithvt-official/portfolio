import FadeIn from '@/components/fade-in'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Experience',
    description: 'Professional experience of Vijith V T, including roles at ThinkPalm Technologies and academic leadership.',
}

export default function Experience() {
    return (
        <div className="px-6 py-20 max-w-5xl mx-auto">
            <FadeIn>
                <h1 className="text-3xl font-bold mb-8">Experience</h1>
            </FadeIn>
            <div className="space-y-12">
                {/* Primary Role */}
                <FadeIn delay={0.1}>
                    <div className="border-l-2 border-neutral-200 pl-6 ml-2">
                        <h2 className="text-xl font-bold">Associate Specialist – AI / Automation</h2>
                        <p className="text-neutral-600 mb-4">ThinkPalm Technologies Pvt. Ltd. | October 2022 – Present</p>
                        <ul className="list-disc list-outside ml-4 space-y-2 text-neutral-700">
                            <li>Developed cross-VM automation frameworks using Robot Framework, Appium, Playwright, SSH, and RDP.</li>
                            <li>Improved automation coverage by over 30% through robust test design and implementation.</li>
                            <li>Delivered training on Python, GenAI, MLOps, and Automation to internal teams.</li>
                            <li>Mentored 200+ engineers, fostering a culture of technical excellence and continuous learning.</li>
                        </ul>
                    </div>
                </FadeIn>

                {/* Secondary Roles */}
                <FadeIn delay={0.2}>
                    <div className="border-l-2 border-neutral-200 pl-6 ml-2">
                        <h2 className="text-xl font-bold">Faculty – Computer Science</h2>
                        <p className="text-neutral-600 mb-4">Government of Kerala | 2018 – 2022</p>
                        <p className="text-neutral-700">
                            Delivered computer science curriculum and mentored students in technical skill development.
                        </p>
                    </div>
                </FadeIn>

                <FadeIn delay={0.3}>
                    <div className="border-l-2 border-neutral-200 pl-6 ml-2">
                        <h2 className="text-xl font-bold">Founder</h2>
                        <p className="text-neutral-600 mb-4">Vijith’s Violin Academy</p>
                        <p className="text-neutral-700">
                            Founded and led a music academy, managing operations and curriculum development.
                        </p>
                    </div>
                </FadeIn>
            </div>
        </div>
    )
}
