import FadeIn from './fade-in'

export default function Hero() {
    return (
        <div className="space-y-8">
            <FadeIn>
                <h1 className="text-5xl font-bold tracking-tight text-neutral-900 sm:text-6xl">
                    Vijith V T
                </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
                <p className="text-2xl font-medium text-neutral-600">
                    AI / Automation Engineer
                </p>
                <p className="text-xl text-neutral-500 mt-2">
                    Senior Software Engineer | Educator
                </p>
            </FadeIn>

            <FadeIn delay={0.2}>
                <p className="max-w-2xl text-lg text-neutral-700 leading-relaxed">
                    Specializing in AI, Automation, and Software Engineering to build scalable, human-centered systems.
                </p>
            </FadeIn>

            <FadeIn delay={0.3}>
                <div className="flex flex-wrap gap-4 pt-4">
                    <a
                        href="/projects"
                        className="px-6 py-3 rounded-lg bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors"
                    >
                        View Projects
                    </a>
                    <a
                        href="/experience"
                        className="px-6 py-3 rounded-lg border border-neutral-200 font-medium hover:bg-neutral-50 transition-colors"
                    >
                        View Experience
                    </a>
                    <a
                        href="/resume"
                        className="px-6 py-3 rounded-lg border border-neutral-200 font-medium hover:bg-neutral-50 transition-colors"
                    >
                        Download Resume
                    </a>
                </div>
            </FadeIn>
        </div>
    )
}
