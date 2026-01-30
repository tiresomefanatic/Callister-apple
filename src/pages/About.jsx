import React from 'react';

const About = () => {
  const team = [
    {
      name: 'Sahana Ramesh',
      role: 'Co-Founder & Leadership Team',
      bio: "Sahana has a strong passion for serving the community and delivering exceptional results in a global context, with a track record spanning start-ups, not-for-profits, consultancies, mature businesses, and government. She's active on company boards and leads marketing strategy & execution and company ESG community & social engagement.",
      image: 'https://img1.wsimg.com/isteam/ip/f75394fd-ede2-4d24-98e7-7341330b3707/Sahana%20Ramesh%20Photo.jpg/:/cr=t:0%25,l:16.63%25,w:66.75%25,h:100%25/rs=w:600,h:600,cg:true'
    },
    {
      name: 'Brendon Callister',
      role: 'Co-Founder & Leadership Team',
      bio: "Brendon Callister is an accomplished, empathetic business leader with decades of senior executive experience, excelling in the areas of management consulting and entrepreneurship. With a proven track record of guiding organisations through innovation, stability, business transformation, cost savings and process improvement, Brendon is able to lead your company and team to new heights.",
      image: 'https://ui-avatars.com/api/?name=Brendon+Callister&background=1D1D1F&color=fff&size=256'
    },
    {
      name: 'Alistair Toscano',
      role: 'Leadership Team',
      bio: "Alistair Toscano is a transformational professional with deep experience in product strategy, leading and building partner solutions to drive products, process and systems from inception to growth. As a change agent Alistair is able to guide your company and team through innovative business and technology transformation and life-cycle product evolution.",
      image: 'https://ui-avatars.com/api/?name=Alistair+Toscano&background=1D1D1F&color=fff&size=256'
    }
  ];

  return (
    <div className="bg-white pt-12">
      {/* Header */}
      <div className="bg-[#F5F5F7] py-20 sm:py-32 text-center">
        <div className="apple-container animate-fade-in">
           <p className="text-gray-900 font-semibold text-xs tracking-wider uppercase mb-3">About Us</p>
          <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight text-gray-900 mb-8">
            Driven by values.
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-gray-500 max-w-3xl mx-auto font-normal leading-relaxed">
            Callister Consulting was founded by Brendon Callister and Sahana Ramesh in 2020. Under their leadership, the firm has grown to a team of expert consultants.
          </p>
        </div>
      </div>

      {/* Team Grid */}
      <div className="bg-white py-24">
        <div className="apple-container">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900">
              The Leadership.
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((person) => (
              <div key={person.name} className="flex flex-col text-center items-center group">
                <div className="mb-8 relative overflow-hidden rounded-full w-48 h-48 sm:w-56 sm:h-56 shadow-sm group-hover:shadow-md transition-all duration-300">
                   <img 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                    src={person.image} 
                    alt={person.name} 
                  />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2 tracking-tight">{person.name}</h3>
                <p className="text-apple-blue font-medium mb-4 text-sm uppercase tracking-wide">{person.role}</p>
                <p className="text-gray-500 leading-relaxed text-[15px]">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;