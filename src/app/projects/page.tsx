import ProjectsGrid from "@/components/ProjectsGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projets - Ingénieur IA & Machine Learning Portfolio",
  description: "Explorez les projets d'Abdelhadi Essabri en Intelligence Artificielle et Machine Learning. Découvrez des projets en IA agentique, LLM, Deep Learning, MLOps avec liens GitHub et démos en direct. Portfolio professionnel démontrant une expertise technique avancée.",
  keywords: [
    "Projets IA",
    "Projets Machine Learning",
    "Projets Deep Learning",
    "Projets MLOps",
    "IA Agentique",
    "LLM Projects",
    "RAG Projects",
    "Transformers Projects",
    "PyTorch Projects",
    "Python IA Projects",
    "MCP Projects",
    "A2A Projects",
    "Computer Vision Projects",
    "NLP Projects",
    "Reinforcement Learning Projects",
    "Portfolio IA",
    "GitHub Projects",
    "Portfolio Technique",
    "Projets Intelligence Artificielle",
    "Machine Learning Portfolio"
  ],
  openGraph: {
    title: "Projets - Ingénieur IA & Machine Learning Portfolio | Abdelhadi Essabri",
    description: "Explorez les projets d'Abdelhadi Essabri en Intelligence Artificielle et Machine Learning. Découvrez des projets en IA agentique, LLM, Deep Learning, MLOps avec liens GitHub et démos.",
    url: "https://abdelhadi-essabri.netlify.app/projects",
    type: "website",
    siteName: "Abdelhadi Essabri Portfolio",
  },
  twitter: {
    title: "Projets - Ingénieur IA & Machine Learning Portfolio | Abdelhadi Essabri",
    description: "Explorez les projets d'Abdelhadi Essabri en Intelligence Artificielle et Machine Learning. Découvrez des projets en IA agentique, LLM, Deep Learning, MLOps avec liens GitHub et démos.",
    card: "summary_large_image",
  },
  alternates: {
    canonical: "https://abdelhadi-essabri.netlify.app/projects",
  },
};

export default function Projects() {
  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-16">
        <Breadcrumbs items={[{ label: "Projets" }]} />
        <h1 className="text-5xl font-bold mb-24 text-center">
          Projets
        </h1>
        <ProjectsGrid />
      </main>
    </div>
  );
}