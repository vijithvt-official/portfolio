import ProjectDetail from '@/components/project-detail'
import FadeIn from '@/components/fade-in'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Projects',
    description: 'Engineering projects and case studies by Vijith V T, featuring cross-VM automation and AI-assisted learning systems.',
}

export default function Projects() {
    return (
        <div className="px-6 py-20 max-w-5xl mx-auto space-y-12">
            <FadeIn>
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">Engineering Projects</h1>
                    <p className="text-lg text-neutral-600 max-w-3xl">
                        Selected works demonstrating architectural reasoning, automation at scale, and human-centered system design.
                    </p>
                </div>
            </FadeIn>

            <div className="space-y-12">
                <FadeIn delay={0.1}>
                    <ProjectDetail
                        title="Enterprise Cross-VM Automation Framework"
                        problemContext="Manual validation across Windows VMs was inefficient and difficult to scale."
                        systemOverview="Designed a framework enabling automated test execution across Windows VMs using SSH and RDP orchestration."
                        tools="Robot Framework, Appium, Playwright, SSH, RDP, Python"
                        engineeringFocus={[
                            "Cross-VM orchestration",
                            "Modular keyword-driven architecture",
                            "Reliability across environments"
                        ]}
                        outcome="Improved automation coverage by over 30%."
                        caseStudyUrl="/case-studies/cross-vm-automation"
                    />
                </FadeIn>

                <FadeIn delay={0.2}>
                    <ProjectDetail
                        title="AI-Assisted Learning & Training Systems"
                        problemContext="Need for scalable, structured upskilling in Python, AI, and automation."
                        systemOverview="Designed AI-assisted learning workflows and hands-on training programs."
                        tools="Python, Generative AI concepts, automation frameworks"
                        engineeringFocus={[
                            "Human-centered system design",
                            "Translating AI concepts into deployable solutions"
                        ]}
                        outcome="Delivered 50+ sessions; mentored 200+ engineers."
                    />
                </FadeIn>
            </div>
        </div>
    )
}
