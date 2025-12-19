import React from 'react';

interface ProjectDetailProps {
    title: string;
    problemContext: string;
    systemOverview: string;
    tools: string;
    engineeringFocus: string[];
    outcome?: string;
    caseStudyUrl?: string;
}

export default function ProjectDetail({
    title,
    problemContext,
    systemOverview,
    tools,
    engineeringFocus,
    outcome,
    caseStudyUrl,
}: ProjectDetailProps) {
    return (
        <div className="border rounded-lg p-8 space-y-6 bg-white">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">{title}</h2>
                {caseStudyUrl && (
                    <a
                        href={caseStudyUrl}
                        className="text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
                    >
                        Read Case Study →
                    </a>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-neutral-900">Problem Context</h3>
                        <p className="text-neutral-700">{problemContext}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-neutral-900">System Overview</h3>
                        <p className="text-neutral-700">{systemOverview}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-neutral-900">Tools & Technologies</h3>
                        <p className="text-neutral-700">{tools}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-neutral-900">Engineering Focus</h3>
                        <ul className="list-disc list-outside ml-4 text-neutral-700">
                            {engineeringFocus.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    {outcome && (
                        <div>
                            <h3 className="font-semibold text-neutral-900">Outcome</h3>
                            <p className="text-neutral-700">{outcome}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
