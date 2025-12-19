import FadeIn from '@/components/fade-in'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Reliable Cross-VM Automation',
    description: 'Case study on building a reliable cross-VM automation architecture for Windows environments.',
}

export default function CrossVMAutomationCaseStudy() {
    return (
        <article className="px-6 py-20 max-w-4xl mx-auto space-y-12">
            <FadeIn>
                <header className="space-y-4 border-b pb-8">
                    <div className="text-sm font-medium text-neutral-500">Case Study</div>
                    <h1 className="text-4xl font-bold">Reliable Cross-VM Automation Architecture for Windows Environments</h1>
                </header>
            </FadeIn>

            <FadeIn delay={0.1}>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">1. Problem Statement</h2>
                    <p className="text-lg text-neutral-700 leading-relaxed">
                        Validating applications across multiple Windows virtual machines presented significant challenges.
                        Traditional single-host automation was insufficient for scenarios requiring interaction between different VMs.
                        Manual validation was inefficient, prone to human error, and difficult to scale as the testing matrix grew.
                    </p>
                </section>
            </FadeIn>

            <FadeIn delay={0.2}>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">2. Architecture Overview</h2>
                    <p className="text-lg text-neutral-700 leading-relaxed">
                        The solution involved designing a centralized orchestration layer capable of managing execution across distributed Windows nodes.
                        The architecture separates the orchestration logic from the execution and reporting layers.
                    </p>
                    <ul className="list-disc list-outside space-y-2 text-neutral-700 ml-4">
                        <li><strong>Orchestration Layer:</strong> Manages the state and sequence of operations across VMs.</li>
                        <li><strong>Communication Layer:</strong> Utilizes SSH for command-line operations and RDP for GUI-based interactions.</li>
                        <li><strong>Execution Layer:</strong> Runs specific test scripts on target nodes using Robot Framework and Appium/Playwright.</li>
                    </ul>
                </section>
            </FadeIn>

            <FadeIn delay={0.3}>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">3. Key Engineering Decisions</h2>
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Why Robot Framework?</h3>
                            <p className="text-neutral-700">
                                Robot Framework was chosen for its keyword-driven approach, allowing for modular and readable test definitions.
                                This facilitated collaboration between developers and testers and enabled easy extension of libraries.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Why SSH + RDP?</h3>
                            <p className="text-neutral-700">
                                A hybrid approach was necessary to handle the full spectrum of Windows interactions.
                                SSH provided a lightweight, reliable channel for system-level commands and file manipulations,
                                while RDP was essential for validating visual UI elements that could not be automated via backend APIs.
                            </p>
                        </div>
                    </div>
                </section>
            </FadeIn>

            <FadeIn delay={0.4}>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">4. Reliability & Scalability Considerations</h2>
                    <p className="text-lg text-neutral-700 leading-relaxed">
                        Ensuring stability in a distributed environment required handling VM state inconsistencies.
                        The framework includes robust error handling and retry mechanisms to manage network flakes or VM unresponsiveness.
                        State cleanup routines ensure that VMs are reset to a known good state before and after test execution, minimizing false positives.
                    </p>
                </section>
            </FadeIn>

            <FadeIn delay={0.5}>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">5. Outcome & Learnings</h2>
                    <ul className="list-disc list-outside space-y-2 text-neutral-700 ml-4">
                        <li><strong>Improved Automation Coverage:</strong> Achieved an increase of over 30% in automation coverage.</li>
                        <li><strong>Maintainability:</strong> The modular architecture reduced maintenance overhead and promoted code reuse.</li>
                        <li><strong>Stability:</strong> Learned valuable lessons on managing cross-environment stability and the importance of rigorous state management in distributed testing.</li>
                    </ul>
                </section>
            </FadeIn>
        </article>
    )
}
