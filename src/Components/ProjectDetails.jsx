import React from "react";
import { useParams, Link } from "react-router-dom";
import projectsData from "../data/projectsData";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);
   console.log(project);
  if (!project) {
    return (
      <div className="container mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <Link to="/projects" className="text-indigo-600 mt-4 block">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-20">
        <h1 className="text-4xl font-bold mb-6 pt-5">{project.name}</h1>
        <div>
            <img
          src={project.images[0]}
          alt={project.name}
          className="w-full  object-cover rounded-xl mb-6"
        />

        <div>
            {/* Links */}
        <div className="flex justify-center gap-4 mb-6">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Live Project
          </a>
          <a
            href={project.githubClient}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 text-white px-4 py-2 rounded-lg"
          >
            GitHub (Client)
          </a>
        </div>    
        </div>
        </div>


        {/* Tech Stack */}
        <h2 className="text-2xl font-semibold mb-3"> Technology Stack</h2>
        <ul className="flex flex-wrap justify-center gap-3 mb-6">
          {project.techStack.map((tech, i) => (
            <li
              key={i}
              className="bg-white border rounded-lg px-3 py-1 text-sm"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Description */}
        <h2 className="text-2xl font-semibold mb-3">Brief Description</h2>
        <p className="text-gray-700 mb-6">{project.description}</p>

       

        {/* Challenges */}
        <h2 className="text-2xl font-semibold mb-3">Challenges Faced</h2>
        <ul className="list-disc list-inside mb-6">
          {project.challenges.map((challenge, i) => (
            <li key={i}>{challenge}</li>
          ))}
        </ul>

        {/* Future Plans */}
        <h2 className="text-2xl font-semibold mb-3">Potential Improvements & Future Plans</h2>
        <ul className="list-disc list-inside">
          {project.futurePlans.map((plan, i) => (
            <li key={i}>{plan}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProjectDetails;
