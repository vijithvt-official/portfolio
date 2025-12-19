interface ProjectCardProps {
    title: string;
    description: string;
    link?: string;
}

export default function ProjectCard({ title, description, link }: ProjectCardProps) {
    return (
        <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-neutral-600 mb-4">{description}</p>
            {link && (
                <a href={link} className="text-blue-600 hover:underline">
                    View Project
                </a>
            )}
        </div>
    );
}
