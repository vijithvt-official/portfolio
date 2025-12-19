import Hero from '@/components/hero'

export default function Home() {
    return (
        <section className="px-6 py-20 max-w-5xl mx-auto">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Person',
                        name: 'Vijith V T',
                        jobTitle: 'AI / Automation Engineer',
                        url: 'https://vijith-vt.com',
                        sameAs: [
                            'https://www.linkedin.com/in/vijithvt', // Replace with actual if known, or keep generic if not provided
                        ],
                    }),
                }}
            />
            <Hero />
        </section>
    )
}
