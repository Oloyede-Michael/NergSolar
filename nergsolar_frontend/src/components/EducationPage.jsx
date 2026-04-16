import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Video,
  Lightbulb,
  ArrowRight,
  PlayCircle,
  Clock,
  GraduationCap,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const EducationPage = () => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulating an API call to fetch educational articles and videos
  useEffect(() => {
    const fetchEducationContent = async () => {
      const mockApiData = [
        {
          id: "edu-1",
          type: "Article",
          title: "How Do Solar Panels Actually Work?",
          description:
            "Discover the science behind photovoltaics. Learn how sunlight is converted into usable direct current (DC) electricity for your home.",
          image: "/images/solar-power-panel.jpg",
          readTime: "5 min read",
          author: "Dr. Adebayo",
          level: "Beginner",
        },
        {
          id: "edu-2",
          type: "Video",
          title: "Sizing Your Off-Grid Solar System",
          description:
            "A comprehensive guide to calculating your load requirements and choosing the right inverter, battery bank, and solar array size.",
          image: "/images/solar_engineers.jpg",
          readTime: "12 min watch",
          author: "Drivex Tech Team",
          level: "Intermediate",
        },
        {
          id: "edu-3",
          type: "Article",
          title: "LiFePO4 vs. Lead Acid Batteries",
          description:
            "Understanding the core differences in lifespan, depth of discharge, and total cost of ownership between modern lithium and traditional lead-acid storage.",
          image: "/images/power_pack.jpg",
          readTime: "8 min read",
          author: "Energy Expert",
          level: "Advanced",
        },
        {
          id: "edu-4",
          type: "Article",
          title: "Maximizing Solar Panel Efficiency",
          description:
            "Tips on angle adjustment, cleaning schedules, and mitigating shading to ensure your panels output their maximum rated power.",
          image: "/images/solar_panels.jpg",
          readTime: "6 min read",
          author: "Maintenance Team",
          level: "Beginner",
        },
        {
          id: "edu-5",
          type: "Video",
          title: "Maintaining Your Solar Inverter",
          description:
            "Step-by-step visual tutorial on checking connections, reading error codes, and ensuring your inverter operates smoothly for decades.",
          image: "/images/solar_image1.jpg",
          readTime: "15 min watch",
          author: "Drivex Tech Team",
          level: "Intermediate",
        },
        {
          id: "edu-6",
          type: "Article",
          title: "The Future of Solar Technology",
          description:
            "Explore upcoming breakthroughs in solar technology, from perovskite solar cells to transparent solar windows and what they mean for consumers.",
          image: "/images/solar_fan.jpg",
          readTime: "10 min read",
          author: "Dr. Adebayo",
          level: "Advanced",
        },
      ];

      // Simulate network delay
      setTimeout(() => {
        setContent(mockApiData);
        setLoading(false);
      }, 800);
    };

    fetchEducationContent();
  }, []);

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-16">
      {/* Education Hero Banner */}
      <div className="relative w-full overflow-hidden bg-gray-900 min-h-[500px] flex items-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay"
          style={{ backgroundImage: "url('/images/solar_engineers.jpg')" }}
        ></div>

        {/* Glowing Sun Effects (matching Sales Page) */}
        <div className="absolute top-10 right-10 md:top-20 md:right-20 w-32 h-32 md:w-64 md:h-64 bg-yellow-400 rounded-full blur-2xl opacity-30 z-0"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[60px] opacity-20 z-0"></div>

        <div className="container mx-auto px-6 py-16 relative z-10">
          <div className="max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-3xl shadow-lg">
            {/* Dynamic Label */}
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-linear-to-r from-cyan-400 to-blue-500 rounded-full text-white font-bold mb-8 shadow-md">
              <GraduationCap size={18} className="animate-bounce" />
              <span>Drivex Knowledge Base</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-transparent bg-clip-text bg-linear-to-r from-white via-yellow-200 to-cyan-200 drop-shadow-sm leading-tight">
              Master Your
              <br />
              Energy Future
            </h1>

            <p className="text-xl md:text-2xl mb-10 text-gray-200 font-medium leading-relaxed max-w-2xl">
              From beginner basics to advanced technical setups, empower yourself with our{" "}
              <span className="text-yellow-400 font-bold">comprehensive guides</span> and expert video tutorials.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("education-content-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-linear-to-r from-cyan-500 to-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-cyan-400 hover:to-blue-500 transition-all shadow-md hover:shadow-lg flex items-center gap-3 group transform hover:-translate-y-1"
            >
              Start Learning
              <ArrowRight
                size={22}
                className="group-hover:translate-x-2 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Educational Pillars (matching Trust Badges) */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex items-center justify-center gap-3 py-2">
              <BookOpen className="text-cyan-500" size={28} />
              <div className="text-left">
                <p className="font-bold text-gray-900">In-Depth Articles</p>
                <p className="text-sm text-gray-500">
                  Detailed written guides & manuals
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 py-2">
              <Video className="text-cyan-500" size={28} />
              <div className="text-left">
                <p className="font-bold text-gray-900">Video Tutorials</p>
                <p className="text-sm text-gray-500">
                  Step-by-step visual learning
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 py-2">
              <Lightbulb className="text-cyan-500" size={28} />
              <div className="text-left">
                <p className="font-bold text-gray-900">Expert Tips</p>
                <p className="text-sm text-gray-500">
                  Maximize efficiency and lifespan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid Section */}
      <div id="education-content-section" className="container mx-auto px-6 mt-12">
        <AnimatedSection>
          <div className="flex justify-between items-end mb-8 border-b border-gray-300 pb-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Latest Resources
              </h2>
              <p className="text-gray-600 mt-2">
                Curated knowledge to help you go green with confidence.
              </p>
            </div>
            <div className="hidden sm:block text-sm font-medium text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full">
              {content.length} Resources Available
            </div>
          </div>
        </AnimatedSection>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            {content.map((item, index) => (
              <AnimatedSection key={item.id} delay={index * 100}>
                <div className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full transform hover:-translate-y-1">
                  {/* Image Area */}
                  <div className="relative aspect-video bg-gray-100 flex items-center justify-center overflow-hidden">
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                      <span className={`text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1 w-max ${item.type === 'Video' ? 'bg-red-500' : 'bg-cyan-600'}`}>
                        {item.type === 'Video' ? <PlayCircle size={12} /> : <BookOpen size={12} />}
                        {item.type}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 z-10">
                      <span className="bg-gray-900/70 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full shadow-sm">
                        {item.level}
                      </span>
                    </div>

                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Video Overlay Indicator */}
                    {item.type === 'Video' && (
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center z-0">
                          <PlayCircle size={48} className="text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                       </div>
                    )}
                  </div>

                  {/* Info Area */}
                  <div className="p-6 flex flex-col grow">
                    <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={14} className="text-cyan-500" />
                        <span>{item.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="ml-1">By {item.author}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-cyan-600 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 mb-6 line-clamp-3 grow leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-100">
                      <button
                        className="text-cyan-600 font-semibold flex items-center gap-2 group/btn hover:text-cyan-700 transition-colors"
                      >
                        {item.type === 'Video' ? 'Watch Video' : 'Read Article'}
                        <ArrowRight
                          size={18}
                          className="group-hover/btn:translate-x-1 transition-transform"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationPage;