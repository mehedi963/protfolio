import React from "react";

const Experience = () => {
  
  const experiences = []; 

  return (
    <section className="py-10 bg-gray-100  " id="experience">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 pt-14 border-b-4 border-blue-500 inline-block">
          Experience
        </h2>

        {experiences.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow-md text-center text-black">
            <p className="text-2xl font-semibold">Open For Work.</p>
            <p className="text-lg mt-2">No professional experience yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-gray-800">{exp.role}</h3>
                <p className="text-blue-500 font-medium">{exp.company}</p>
                <span className="text-sm text-gray-400">{exp.duration}</span>
                <p className="mt-3 text-gray-600">{exp.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
