import background2 from '../assets/img/Learnbadge.png'
import { motion } from 'framer-motion';
import searchIcon from '../assets/img/glass1.png';
import anglepng from '../assets/img/angle.png';
import Learnhero from '../assets/img/learn-hero.webp';
import rocket from '../assets/img/swag-jobs-1.svg'; // Example icon, replace with your actual asset
import { useState } from "react";
import rocket1 from '../assets/img/swag-jobs-2.svg';
import rocket2 from '../assets/img/swag-jobs-3.svg';
import rocket3 from '../assets/img/swag-jobs-4.svg';
import ArrowUp from '../assets/img/right-up.png';




const Learn = () => {
  return (
    <section>
   <div className="relative min-h-[40vh] w-full bg-[#00AFFF]">
      {/* Overlay image at right bottom, reduced width */}
       <img
    src={background2}
    alt="background overlay"
    className="absolute -right-20 bottom-0 w-275 h-auto object-contain pointer-events-none z-0"
  />
      {/* Your content goes here */}
       <div className="relative z-10 flex flex-col md:flex-row justify-between items-center max-w-[90rem] mx-auto px-8 space-y-16 ">
  <div className="flex-1 flex flex-col items-start justify-start text-left mt-2 md:mt-0 w-full " style={{maxWidth: 'none'}}>
          <div className="inline-flex items-center  py-1 rounded-full mb-4 font-light text-white ">
            <span className="text-ssm md:text-ssm">HNG</span>
            <img src={anglepng} alt="HNG Internship" className="h-1.5 w-2 mx-1 invert brightness-0" />
            <span className="font-light text-ssm md:text-ssm ">Learn</span>
          </div>
          <div className="w-full max-w-none md:max-w-[900px] lg:max-w-[1200px]">
            <h1 className="text-3xl md:text-6xl font-bold text-white mb-8">Launch Your Tech Career With HNG's Live, Beginner-Friendly Classes</h1>
            <p className='text-ssm md:text-xl text-white font-light mb-4'> Gain in-demand tech skills with our live, beginner-friendly classes. Led by industry<br/>
               experts, these interactive sessions will equip you with the practical skills you need to <br/>
               confidently start your tech career.</p>
          </div>
          <div>
            
          </div>
        </div>
        <div className="-mt-20 md:mt-0">
          <div className="relative flex items-center justify-center w-full h-full md:-right-26 ">
          <img src={Learnhero} alt="learn-hero" className="h-70 w-76 md:h-136 md:w-126 mx-1 object-contain" />
          </div>
        </div>
      </div>
    </div>

    {/* next section below */}
    <LearnSection />
    <TopCategoriesSection />
    <TopicCategory />

    <section className='w-full py-10 px-6 md:px-30 bg-white'>
        <div className='text-center mb-10'>
          <h2 className='md:text-4xl text-[24px] font-boldlight mb-4'>Trusted by Tech Talents in and Other Fields</h2>
          <p className='md:text-xl text-[15px] font-light text-gray-500'>HNG Learn is chosen by Tech Talents to to learn beginner to advanced concepts across all tech tracks, ensuring they stay at the forefront of innovation and success. Here's what a few of them have to say...</p>
        </div>
        <div className="w-full overflow-x-hidden flex justify-center">
          <div className="flex gap-8 animate-scroll-x" style={{ minWidth: '1800px' }}>
            {/* Testimonial 1 */}
            <div className="bg-white rounded-[1rem] border border-[#f2f2f2] px-4.5 py-8 flex flex-col justify-between md:min-w-[370px] md:max-w-[400px] ">
              <h3 className="text-2xl font-boldlight mb-3">Life-changing!</h3>
              <p className="text-gray-500 text-sm mb-3">The mentorship and practical exercises in this backend course were a game-changer. I was able to build and deploy a full-scale API.</p>
              <div className="flex items-center mt-auto">
                <img src="/src/assets/img/henry.jpg" alt="John Webster" className="w-12 h-12 rounded-full object-cover mr-3" />
                <div>
                  <div className="font-boldlight text-black">John Webster</div>
                  <div className="text-sm text-gray-500">Completed <span className="text-[#19bfff]">Backend Development</span></div>
                </div>
              </div>
            </div>
            {/* Testimonial 2 */}
            <div className="bg-white rounded-[1rem] border border-[#f2f2f2] px-4.5 py-8 flex flex-col justify-between md:min-w-[370px] md:max-w-[400px] ">
              <h3 className="text-2xl font-boldlight mb-3">Excellent!</h3>
              <p className="text-gray-500 text-sm mb-3">I'm proud to say that after a few months of taking this course, I passed my exam and am now an AWS Certified Cloud Practitioner!</p>
              <div className="flex items-center mt-auto">
                <img src="/src/assets/img/abdulmujeeb.jpg" alt="Jamal Brooks" className="w-12 h-12 rounded-full object-cover mr-3" />
                <div>
                  <div className="font-boldlight text-black">Jamal Brooks</div>
                  <div className="text-sm text-gray-500">Completed <span className="text-[#19bfff]">DevOps</span></div>
                </div>
              </div>
            </div>
            {/* Testimonial 3 */}
            <div className="bg-white rounded-[1rem] border border-[#f2f2f2] px-4.5 py-8 flex flex-col justify-between md:min-w-[370px] md:max-w-[400px] ">
              <h3 className="text-2xl font-boldlight mb-3">Awesome!</h3>
              <p className="text-gray-500 text-sm mb-3">The course content was incredibly detailed and practical. I've already applied several concepts to my work projects, my designs have improved.</p>
              <div className="flex items-center mt-auto">
                <img src="/src/assets/img/henry.jpg" alt="Sarah Johnson" className="w-12 h-12 rounded-full object-cover mr-3" />
                <div>
                  <div className="font-boldlight text-black">Sarah Johnson</div>
                  <div className="text-sm text-gray-500">Completed <span className="text-[#19bfff]">UI/UX Design</span></div>
                </div>
              </div>
            </div>
            {/* Repeat for seamless loop */}
            <div className="bg-white rounded-[1rem] border border-[#f2f2f2] px-4.5 py-8 flex flex-col justify-between md:min-w-[370px] md:max-w-[400px] ">
              <h3 className="text-2xl font-boldlight mb-3">Life-changing!</h3>
              <p className="text-gray-500 text-sm mb-3">The mentorship and practical exercises in this backend course were a game-changer. I was able to build and deploy a full-scale API.</p>
              <div className="flex items-center mt-auto">
                <img src="/src/assets/img/henry.jpg" alt="John Webster" className="w-12 h-12 rounded-full object-cover mr-3" />
                <div>
                  <div className="font-boldlight text-black">John Webster</div>
                  <div className="text-sm text-gray-500">Completed <span className="text-[#19bfff]">Backend Development</span></div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[1rem] border border-[#f2f2f2] px-4.5 py-8 flex flex-col justify-between md:min-w-[370px] md:max-w-[400px] ">
              <h3 className="text-2xl font-boldlight mb-3">Excellent!</h3>
              <p className="text-gray-500 mb-3 text-sm">I'm proud to say that after a few months of taking this course, I passed my exam and am now an AWS Certified Cloud Practitioner!</p>
              <div className="flex items-center mt-auto">
                <img src="/src/assets/img/abdulmujeeb.jpg" alt="Jamal Brooks" className="w-12 h-12 rounded-full object-cover mr-3" />
                <div>
                  <div className="font-boldlight text-black">Jamal Brooks</div>
                  <div className="text-sm text-gray-500">Completed <span className="text-[#19bfff]">DevOps</span></div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[1rem] border border-[#f2f2f2] px-4.5 py-8 flex flex-col justify-between md:min-w-[370px] md:max-w-[400px] ">
              <h3 className="text-2xl font-boldlight mb-3">Awesome!</h3>
              <p className="text-gray-500 text-sm mb-3">The course content was incredibly detailed and practical. I've already applied several concepts to my work projects, my designs have improved.</p>
              <div className="flex items-center mt-auto">
                <img src="/src/assets/img/henry.jpg" alt="Sarah Johnson" className="w-12 h-12 rounded-full object-cover mr-3" />
                <div>
                  <div className="font-boldlight text-black">Sarah Johnson</div>
                  <div className="text-sm text-gray-500">Completed <span className="text-[#19bfff]">UI/UX Design</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @keyframes scroll-x-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .animate-scroll-x {
            animation: scroll-x-right 30s linear infinite;
            display: flex;
          }
        `}</style>
        <div className="flex justify-center mt-10">
          <button className="bg-[#19bfff] text-white text-sm  px-4 py-3 rounded-lg font-light shadow hover:bg-[#01AEFF] transition">HNG Articles</button>
        </div>
    </section>
    </section>
  )
}

export default Learn
export { LearnSection, TopCategoriesSection, TopicCategory };

// Next Section: Course Grid

const courses = [
  {
    title: 'NoCode Automations',
    desc: 'Build apps and workflows without writing a single line of code.',
    color: 'bg-[#E8A873]',
    icon: rocket,
  },
  {
    title: 'Graphic Design',
    desc: 'Create stunning visuals for brands, marketing, and digital content.',
    color: 'bg-[#DAF2FF]',
    icon: rocket,
  },
  {
    title: 'Product Management',
    desc: 'Lead product development from idea to launch and beyond.',
    color: 'bg-[#E9E772]',
    icon: rocket,
  },
  {
    title: 'Video Editing and Content Creating',
    desc: 'Produce professional-grade videos and engaging digital content.',
    color: 'bg-[#DAF2FF]',
    icon: rocket,
  },
  {
    title: 'Virtual Assistant',
    desc: 'Master the essential skills to support businesses from anywhere.',
    color: 'bg-[#FFFBDB]',
    icon: rocket,
  },
  {
    title: 'Data Analysis',
    desc: 'Transform raw data into actionable insights and businesses solution.',
    color: 'bg-[#E0E3F9]',
    icon: rocket,
  },
  {
    title: 'DevOps',
    desc: 'Automate deployments, manage cloud infrastructural, and streamline software delivery.',
    color: 'bg-[#EAF9E0]',
    icon: rocket,
  },
  {
    title: 'Frontend Development',
    desc: 'Build modern, responsive websites and user interfaces.',
    color: 'bg-[#E8A873]',
    icon: rocket,
  },
  {
    title: 'Mobile Developer',
    desc: 'Creates high-performance applications for various platforms.',
    color: 'bg-[#FFDCDB]',
    icon: rocket,
  },
  {
    title: 'Quality Assurance',
    desc: 'Ensure software quality with comprehensive manual and automated testing.',
    color: 'bg-[#E9E772]',
    icon: rocket,
  },
  {
    title: 'Sales and Marketing',
    desc: 'Drive growth with modern digital sales and marketing strategies.',
    color: 'bg-[#DAF2FF]',
    icon: rocket,
  },
  {
    title: 'UI/UX Designer',
    desc: 'Design intuitive, user-friendly digital experiences.',
    color: 'bg-[#F9E0F3]',
    icon: rocket,
  },
  {
    title: 'Backend Developer',
    desc: 'Learn to build scalable, secure server-side systems.',
    color: 'bg-[#FFFBDB]',
    icon: rocket,
  },
];



function LearnSection() {
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.section
      className="w-full bg-white py-16"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="max-w-8xl mx-auto px-6 md:px-30 ">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">Ready to Build the Career You Want?</h2>
        <p className="text-gray-600 mb-8">Our live classes provide the practical skills and hands-on experience you need to confidently step into your next role. With expert guidance and practical projects, you'll be prepared for the real world.</p>
        <div className="flex items-center mb-8">
          <div className="flex items-center flex-1 bg-white rounded-full border border-gray-200">
            <img src={searchIcon} alt="search" className="w-6 h-6 ml-4 mr-2" />
            <input
              type="text"
              placeholder="Find a career, or topic"
              className="flex-1 px-0 py-5 rounded-full focus:outline-none bg-transparent"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button
            className="ml-2 px-6 py-5 bg-[#02afff] text-white rounded-xl font-semibold"
            onClick={() => setSearch("")}
          >Go</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 cursor-pointer">
          {filteredCourses.length > 0 ? filteredCourses.map((course, idx) => (
            <div key={idx} className="bg-white rounded shadow p-6 flex flex-col  hover:translate-y-1 transition-all duration-300">
              <div className={`rounded-xl mb-4 flex items-center justify-center h-55 ${course.color}`}> 
                <img src={course.icon} alt="icon" className="h-30 w-30  " />
              </div>
              <h3 className="md:text-lg text-[14px] font-semibold mb-2 text-gray-900 hover:underline">{course.title}</h3>
              <p className="text-gray-500 mb-4">{course.desc}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span className="flex items-center"><svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 17l4 4 4-4m-4-5v9"/></svg>6 Weeks</span>
                <span className="flex items-center"><svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-3-3h-4a3 3 0 00-3 3v2h5z"/></svg>50 Slots available</span>
              </div>
              <button className="w-full border border-gray-300 rounded-xl py-2 font-semibold hover:bg-gray-50 transition">Learn More <span className="ml-2">💃</span></button>
            </div>
          )) : (
            <div className="col-span-3 text-center text-gray-400 py-12">No courses found.</div>
          )}
        </div>
      </div>
    </motion.section>
  );
}

// Add this below your main export in Learn.tsx

// Top Categories Section
const topCategories = [
  {
    title: 'Software Development',
    color: 'bg-[#F3FAFF]',
    icon: rocket,
  },
  {
    title: 'Design And Creativity',
    color: 'bg-[#8EEEEE]',
    icon: rocket1,
  },
  {
    title: 'Sales And Marketing',
    color: 'bg-[#C7E7FF]',
    icon: rocket2,
  },
  {
    title: 'Business Support',
    color: 'bg-[#F9EFFF]',
    icon: rocket3,
  },
  {
    title: 'Data & Analytics',
    color: 'bg-[#F9EFFF]',
    icon: rocket,
  },
  {
    title: 'Data & Analytics',
    color: 'bg-[#F9EFFF]',
    icon: rocket1,
  },
];

function TopCategoriesSection() {
  return (
    <section className="w-full py-10">
      <div className="max-w-8xl mx-auto px-6 md:px-30 ">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">Top Categories</h2>
        <p className="text-gray-600 mb-8">Check out our bestsellers amongst learners!</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: [0, -30, 0, -20, 0, -10, 0, -5, 0, 0] }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 2.5, delay: idx * 0.15, times: [0,0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,1], ease: 'easeInOut' }}
              className={`group rounded-2xl ${cat.color} p-10 flex flex-col items-start justify-start shadow-md relative cursor-pointer`}
            >
              <img src={cat.icon} alt="icon" className="h-45 w-45 object-contain mb-25" />
              <h3 className="md:text-2xl text-[16px] font-semibold text-gray-900 text-center mb-2 flex items-start ">{cat.title}</h3>
              <span className="absolute top-85 right-8 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="flex items-center justify-center rounded-full bg-black w-15 h-15">
                  <img src={ArrowUp} alt="arrow" className="w-6 h-6 invert" />
                </span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// topicCategory data
const leftCategories = [
  {
    key: "software",
    label: "Software Development",
    rightList: ["Web Development", "Mobile Development", "Python", "Docker"],
  },
  {
    key: "design",
    label: "Design",
    rightList: ["Figma", "Adobe Photoshop", "UI/UX Design", "Graphic Design"],
  },
  {
    key: "marketing",
    label: "Marketing",
    rightList: ["SEO", "Content Marketing", "Social Media Marketing", "Email Marketing"],
  },
  {
    key: "video",
    label: "Video Editing",
    rightList: ["Adobe Premiere", "Final Cut Pro", "After Effects", "Storyboarding"],
  },
  {
    key: "product",
    label: "Product Management",
    rightList: ["Jira", "Agile Methodologies", "Product Roadmapping", "User Stories"],
  },
];

function TopicCategory() {
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [animating, setAnimating] = useState(false);
  const [, setPrevIndex] = useState(0);
  const currentRightList = leftCategories[selectedCategoryIdx].rightList;

  // Mobile navigation handlers with animation
  const handlePrev = () => {
    if (selectedCategoryIdx > 0) {
      setSlideDirection('left');
      setPrevIndex(selectedCategoryIdx);
      setAnimating(true);
      setTimeout(() => {
        setSelectedCategoryIdx(idx => idx - 1);
        setAnimating(false);
      }, 350);
    }
  };
  const handleNext = () => {
    if (selectedCategoryIdx < leftCategories.length - 1) {
      setSlideDirection('right');
      setPrevIndex(selectedCategoryIdx);
      setAnimating(true);
      setTimeout(() => {
        setSelectedCategoryIdx(idx => idx + 1);
        setAnimating(false);
      }, 350);
    }
  };

  return (
    <div id="topicCategory" style={{ marginTop: "4rem" }} className="max-w-8xl mx-auto px-6 md:px-30 mb-20">
      <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem", color: "#222" }}>
        Featured topics by Category
      </h2>
      <p className='text-ssm mb-15 text-[#64748b]'>These Topics might interest you</p>
      <section
        style={{ background: "#f7fbfd", padding: "1rem", borderRadius: "16px", boxShadow: "0 2px 16px #0001" }}
        className="flex flex-col md:flex-row gap-4 md:gap-8"
      >
        {/* Mobile: show only one left label and its right list, with nav buttons totally outside card */}
        <div className="block md:hidden w-full relative">
          <div style={{ background: '#f7fbfd', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ textAlign: 'center', background: '#19bfff', color: '#fff', padding: '1rem', borderRadius: '8px', fontWeight: 500, marginBottom: '1.5rem' }}>
              {leftCategories[selectedCategoryIdx].label}
            </div>
            <div
              className="mobile-slide-card"
              style={
                animating
                  ? slideDirection === 'left'
                    ? { transform: 'translateX(-100%)', opacity: 0, transition: 'transform 0.35s, opacity 0.35s' }
                    : { transform: 'translateX(100%)', opacity: 0, transition: 'transform 0.35s, opacity 0.35s' }
                  : { transform: 'translateX(0)', opacity: 1, transition: 'transform 0.35s, opacity 0.35s' }
              }
            >
              {currentRightList.map(item => (
                <div key={item} style={{ background: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', boxShadow: '0 1px 4px #0001', border: '1px solid #eee', fontWeight: 500 }}>
                  <span style={{ flex: 1 }}>{item}</span>
                  <span className='text-sm' style={{  marginLeft: '1rem', whiteSpace: 'nowrap' }}>80+ listeners</span>
                  <span style={{ background: '#19bfff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem', marginLeft: '1rem' }}>&#8594;</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Desktop: show all left labels and right list for selected */}
        <div className="hidden md:flex" style={{ minWidth: "460px", flexDirection: 'column' }}>
          {leftCategories.map((cat, idx) => (
            <div
              key={cat.key}
              onClick={() => setSelectedCategoryIdx(idx)}
              style={{
                cursor: "pointer",
                background: selectedCategoryIdx === idx ? "#19bfff" : "#fff",
                color: selectedCategoryIdx === idx ? "#fff" : "#64748b",
                padding: "1rem",
                borderRadius: "8px",
                marginBottom: "1rem",
                fontWeight: 500,
                boxShadow: selectedCategoryIdx === idx ? "0 2px 8px #19bfff33" : "none",
                border: selectedCategoryIdx === idx ? "2px solid #19bfff" : "1px solid #eee",
                transition: "all 0.2s",
              }}
            >
              {cat.label}
            </div>
          ))}
        </div>
        <div className="hidden md:flex" style={{ flex: 1, flexDirection: 'column', gap: '1rem' }}>
          {currentRightList.map(item => (
            <div key={item} style={{ background: '#fff', padding: '1rem 1.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center', boxShadow: '0 1px 4px #0001', border: '1px solid #eee', fontWeight: 500 }}>
              <span style={{ flex: 1 }}>{item}</span>
              <span className='font-light text-sm text-black' style={{ marginLeft: '1rem', whiteSpace: 'nowrap' }}>80+ listeners</span>
              <span style={{ background: '#19bfff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem', marginLeft: '1rem' }}>&#8594;</span>
            </div>
          ))}
        </div>
      </section>
      {/* Navigation arrows at bottom, totally outside card */}
  <div className="block md:hidden lg:hidden w-full flex justify-between mt-6 mb-4">
        <button onClick={handlePrev} disabled={selectedCategoryIdx === 0} style={{ background: '#19bfff', borderRadius: '50%', width: 48, height: 48, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, color: '#fff', cursor: selectedCategoryIdx === 0 ? 'not-allowed' : 'pointer', boxShadow: '0 2px 8px #19bfff33' }}>
          &#8592;
        </button>
        <button onClick={handleNext} disabled={selectedCategoryIdx === leftCategories.length - 1} style={{ background: '#19bfff', borderRadius: '50%', width: 48, height: 48, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, color: '#fff', cursor: selectedCategoryIdx === leftCategories.length - 1 ? 'not-allowed' : 'pointer', boxShadow: '0 2px 8px #19bfff33' }}>
          &#8594;
        </button>
      </div>
    </div>



  );
}