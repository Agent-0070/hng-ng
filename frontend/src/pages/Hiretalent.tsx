import background2 from '../assets/img/Learnbadge.png'
import anglepng from '../assets/img/angle.png';
import anglep from '../assets/img/arrow.svg';
import logoo from '../assets/img/logoo.svg';
import badgehireone from '../assets/img/badgehireone.svg';
import rightArrow from '../assets/img/rightArrow.png';
import downarrow from '../assets/img/downarrow.png';
import searchIcon from '../assets/img/glass1.png';
import hero1 from '../assets/img/hero-1.png';
import hero2 from '../assets/img/hero-2.png';
import hero3 from '../assets/img/hero-3.png';
import { useState, useEffect } from 'react';
import tribecx from '../assets/img/tribecx.png';
import upperlink from '../assets/img/upperlink.png';
import verifi from '../assets/img/verifi.png';
import softcom from '../assets/img/softcom.png';
import paystack from '../assets/img/paystack.png';
import parthian from '../assets/img/parthian.png';
import oracle from '../assets/img/oracle.png';
import neukleos from '../assets/img/neukleos.png';
import korapay from '../assets/img/korapay.png';
import intellitech from '../assets/img/intellitech.png';
import i4g from '../assets/img/i4g.png';
import figma from '../assets/img/figma.png';
import bluechip from '../assets/img/bluechip.png';
import chatdesk from '../assets/img/chatdesk.png';
import groove from '../assets/img/groove.png';
import flutterwave from '../assets/img/flutterwave.png';
import splashTwo from '../assets/img/splash_two.svg';
import { Link } from 'react-router-dom';
import rocket1 from '../assets/img/swag-jobs-2.svg';
import rocket2 from '../assets/img/rocket7.png';
import rocket3 from '../assets/img/rocket6.svg';
import ArrowUp from '../assets/img/right-up.png';
import rocket from '../assets/img/rocket10.svg'; 
import rocket8 from '../assets/img/rocket8.svg';
import rocket9 from '../assets/img/rocket9.svg';
import { motion } from 'framer-motion';


const Hiretalent = () => {
  const heroImages = [hero1, hero2, hero3];
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 7000); // Change every 7 seconds
    return () => clearInterval(interval);
  }, []);

  const skillCategories = [
    {
      name: "Top Skills",
      subtitle: "Hire Developers with Skills in Demand!",
      skills: [
        { title: "iOS Developers", count: "29+" },
        { title: "Android Developers", count: "46+" },
        { title: "Flutter Developers", count: "45+" },
         { title: "iOS Developers", count: "29+" },
        { title: "Android Developers", count: "46+" },
        { title: "Flutter Developers", count: "45+" },
         { title: "iOS Developers", count: "29+" },
        { title: "Android Developers", count: "46+" },
        { title: "Flutter Developers", count: "45+" },
         { title: "iOS Developers", count: "29+" },
        { title: "Android Developers", count: "46+" },
        
        // ...add more as needed
      ],
    },
    {
      name: "Trending Skills",
      subtitle: "",
      skills: [
        { title: "React Native Developers", count: "36+" },
        { title: "Xamarin Developers", count: "34+" },
        { title: "NativeScript Developers", count: "46+" },
        // ...add more as needed
      ],
    },
    {
      name: "Mobile Development",
      subtitle: "",
      skills: [
        { title: "Unity Mobile Developers", count: "20+" },
        { title: "Mobile Game Developers", count: "23+" },
        { title: "AR/VR Mobile Developers", count: "50+" },
        { title: "Kotlin Developers", count: "42+" },
        // ...add more as needed
      ],
    },
    {
      name: "Software Development",
      subtitle: "",
      skills: [
        // ...add skills for this category
      ],
    },
    {
      name: "Product Design",
      subtitle: "",
      skills: [
        // ...add skills for this category
      ],
    },
    {
      name: "Product Management",
      subtitle: "",
      skills: [
        // ...add skills for this category
      ],
    },
  ];

  const [activeCategory, setActiveCategory] = useState(0);
  const [search, setSearch] = useState("");

  // Filtered skills for the active category
  const filteredSkills = skillCategories[activeCategory].skills.filter(skill =>
    skill.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className='w-full'>
  <div className="relative min-h-[85vh] w-full bg-[#00AFFF]">
      {/* Background image: behind everything */}
      <img
        src={background2}
        alt="background overlay"
        className="absolute -right-20 bottom-0 w-275 h-auto object-contain pointer-events-none z-0"
      />
      {/* All other content: higher z-index */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center max-w-[90rem] mx-auto px-8 pt-16 ">
  <div className="flex-1 flex flex-col items-start justify-start text-left mt-2 md:mt-0 w-full" style={{maxWidth: 'none'}}>
          <div className="inline-flex items-center bg-white px-4 py-1 rounded-full mb-4 font-light ">
            <span className="text-sm md:text-base">HNG</span>
            <img src={anglepng} alt="HNG Internship" className="h-2 w-2 mx-1" />
            <span className="font-light text-sm md:text-base">HNG Hire</span>
          </div>
          <div className="w-full max-w-none md:max-w-[900px] lg:max-w-[1200px]">
            <h1 className="text-3xl md:text-6xl font-bold text-white mb-8">Hire the Best Talents in the Tech Industry</h1>
            <p className='text-sm md:text-ssm text-white font-light mb-4'> Hire tech talent across the world. Find skilled tech professionals in various roles with expertise <br/>
              in different technologies and tools, ready for remote, hybrid, on-site, or freelance roles to meet <br/>
              your business needs.</p>
          </div>
          <div>
            <Link to="/register" className="mt-6 inline-block bg-white px-6 py-3 
              rounded-full hover:bg-gray-100 transition text-sm md:text-base">Hire now
              <span>
                <img src={anglep} alt='arrow' className='inline-block h-6 w-6 ml-2'/>
              </span>
            </Link>
          </div>
        </div>
        <div className="-mt-20 md:mt-0">
          <div className="relative flex items-center justify-center w-full h-full">
            <img src={logoo} alt="hiretalent-logo" className="h-166 w-116 md:h-166 md:w-136 mx-1" />
            <img src={badgehireone} alt="badge hire one" className="absolute left-24 bottom-0 -translate-x-1/2 w-52 h-63 md:left-80 md:-bottom-16 md:w-75 md:h-80 object-contain z-30 pointer-events-none" />
            <img src={heroImages[currentHero]} alt="hero overlay" className="absolute top-25 left-[40%] 
            md:top-16 -translate-x-1/2 h-106 w-116 md:h-136 md:w-166 object-cover transition-all duration-500" style={{zIndex: 2}} />
          </div>
        </div>
      </div>
    </div>


       {/* Additional content below the hero section */}
    <div className='w-full px-4 md:px-26 flex justify-between mx-auto pt-8 md:pt-12'>
      <div className='md:max-w-3xl md:px-16'>
        <h2 className='text-sm font-light md:text-lg mb-4  text-[#B0B0B0]'>
          TRUSTED BY LEADING BRANDS AND STARTUPS...</h2>
      </div>
      <div className="overflow-x-hidden w-full py-8 px-2">
            <div className="flex items-center gap-10 animate-marquee whitespace-nowrap" style={{animation: 'company-marquee 18s linear infinite'}}>
              {/* First set of logos */}
              <img src={tribecx} alt="Tribecx" className="h-8 w-auto inline-block" />
              <img src={upperlink} alt="Upperlink" className="h-8 w-auto inline-block" />
              <img src={verifi} alt="Verifi" className="h-8 w-auto inline-block" />
              <img src={softcom} alt="softcom" className="h-8 w-auto inline-block" />
              <img src={paystack} alt="Paystack" className="h-8 w-auto inline-block" />
              <img src={parthian} alt="Parthian" className="h-8 w-auto inline-block" />
              <img src={oracle} alt="Oracle" className="h-8 w-auto inline-block" />
              <img src={neukleos} alt="Neukleos" className="h-8 w-auto inline-block" />
              <img src={korapay} alt="Korapay" className="h-8 w-auto inline-block" />
              <img src={intellitech} alt="Intellitech" className="h-8 w-auto inline-block" />
              <img src={i4g} alt="I4G" className="h-8 w-auto inline-block" />
              <img src={figma} alt="Figma" className="h-8 w-auto inline-block" />
              <img src={bluechip} alt="Bluechip" className="h-8 w-auto inline-block" />
              <img src={chatdesk} alt="Chatdesk" className="h-8 w-auto inline-block" />
              <img src={groove} alt="Groove" className="h-8 w-auto inline-block" />
              <img src={flutterwave} alt="Flutterwave" className="h-8 w-auto inline-block" />
              {/* Duplicate for seamless loop */}
              <img src={tribecx} alt="Tribecx" className="h-8 w-auto inline-block" />
              <img src={upperlink} alt="Upperlink" className="h-8 w-auto inline-block" />
              <img src={verifi} alt="Verifi" className="h-8 w-auto inline-block" />
              <img src={softcom} alt="softcom" className="h-8 w-auto inline-block" />
              <img src={paystack} alt="Paystack" className="h-8 w-auto inline-block" />
              <img src={parthian} alt="Parthian" className="h-8 w-auto inline-block" />
              <img src={oracle} alt="Oracle" className="h-8 w-auto inline-block" />
              <img src={neukleos} alt="Neukleos" className="h-8 w-auto inline-block" />
              <img src={korapay} alt="Korapay" className="h-8 w-auto inline-block" />
              <img src={intellitech} alt="Intellitech" className="h-8 w-auto inline-block" />
              <img src={i4g} alt="I4G" className="h-8 w-auto inline-block" />
              <img src={figma} alt="Figma" className="h-8 w-auto inline-block" />
              <img src={bluechip} alt="Bluechip" className="h-8 w-auto inline-block" />
              <img src={chatdesk} alt="Chatdesk" className="h-8 w-auto inline-block" />
              <img src={groove} alt="Groove" className="h-8 w-auto inline-block" />
              <img src={flutterwave} alt="Flutterwave" className="h-8 w-auto inline-block" />
            </div>
          </div>
    </div>
    {/* another section */}
     <section className="w-full pt-35 bg-white">
        <div className="max-w-8xl  mx-auto px-6 md:px-28 flex flex-col md:flex-row gap-14 items-start">
    {/* Left: Blue Card */}
    <div
      className="bg-[#00AFFF] rounded-xl p-8 text-white md:w-[480px] w-full flex pt-25 flex-col justify-center"
      style={{
        backgroundImage: `url(${splashTwo})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right top",
        backgroundSize: "300px",
      }}
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-6 leading-tight">
        We're the World's<br /> Best Tech Talent<br /> Marketplace!
      </h2>
      <div className="flex items-center gap-2 mb-2">
        <span className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 fill-gray-300 stroke-gray-300">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </span>
        <span className="text-2xl font-bold">4.90/5</span>
      </div>
      <p className="text-base font-light">Businesses rate talents from HNG.</p>
    </div>

    {/* Right: Steps */}
    <div className="flex-1 mt-10">
      <h2 className="text-2xl md:text-4xl font-bold mb-4 text-[#23272A]">
        <span className=" px-2">Ready to start HIRING?</span>
      </h2>
      <p className="mb-6 text-[#23272A] text-sm">
        Are you ready to start hiring? Here are the steps you'll need to follow!
      </p>
      <div className="flex flex-col gap-4">
        {/* Step 1 */}
          <div className="flex flex-row items-start gap-5 pb-4"> 
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-6 w-6 fill-gray-400 stroke-none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
            <div className="flex flex-col">
              <h1 className="font-semibold text-sm md:text-sm">Fill this <a href='' className='underline text-[#00AFFF]'>form</a> so we understand your needs!</h1>
              <p className='text-sm  font-light'>This is just to give us a clearer overview of what your hiring requirements are before anything else!</p>
            </div>
          </div>
        {/* Step 2 - Highlighted */}
        <div className="flex flex-row items-start gap-5 pb-4"> 
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-6 w-6 fill-gray-400 stroke-none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
            <div className="flex flex-col">
              <h1 className="font-semibold text-sm md:text-sm">Talk to One of Our Industry Experts to understand your needs.
</h1>
              <p className='text-sm  font-light'>Let us know your hiring needs—we'll source, screen, and match the best candidates for you.</p>
            </div>
          </div>
        {/* Step 3 */}
         <div className="flex flex-row items-start gap-5 pb-4"> 
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-6 w-6 fill-gray-400 stroke-none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
            <div className="flex flex-col">
              <h1 className="font-semibold text-sm md:text-sm">Quickly connect with the right talent, often within 24 hours.</h1>
              <p className='text-sm  font-light'>Drop your details in  the form, and we'll connect you with top tech talent- quickly and efficiently.</p>
            </div>
          </div>
      </div>
    </div>
  </div>
</section>


   {/* look for top tech talent */}

     <section className='w-full mt-25'>
        <div className='max-w-8xl mx-auto px-6 md:px-35 flex flex-col md:flex-row md:gap-25 gap-10  items-center pt-20 pb-10'>
          <div className='md:max-w-[400px] text-left'>
            <div className='md:max-w-[300px] '>
                <h2 className='text-2xl md:text-5xl font-[500] mb-4.5'>Looking for Top Tech Talent? Start Here!🚀</h2>
            </div>
            <p className='md:text-ssm text-sm font-light'>Tell us what you need, and we’ll handle the rest. Fill out the form 👉 and let’s get your hiring sorted—fast, seamless, and stress-free!

</p>
          </div>

          {/* right side */}
          <div className='md:max-w-6xl shadow-[-31px_-25px_45px_-9px_#00000027] rounded-xl p-8'>
            <div>
              <h1 className='text-xl'>Hi there! 👋</h1>
              <p className='text-sm font-light mb-5'>Let us know more about you!</p>

            </div>
             {/*form section */}
       <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className='md:w-[400px]'>
          <label className="block text-sm font-light mb-1">First name *</label>
          <input className="placeholder:flex h-10 w-full rounded-md bg-transparent
           px-3 py-2 text-sm border font-light border-gray-200 outline-none" id="firstName" placeholder="Jane" value=""/>
        </div>
        <div>
          <label className="block text-sm font-light mb-1">Last name*</label>
          <input className="placeholder flex h-10 w-full font-light rounded-md bg-transparent px-3 py-2 text-sm  
          border border-gray-200 font-light outline-none" id="lastName" placeholder="Smith" value=""/>
        </div>
        <div>
          <label className="block text-sm font-light mb-1">Company email*</label>
          <input className="placeholder flex h-10 w-full rounded-md bg-transparent
           px-3 py-2 text-sm  font-light border border-gray-200 outline-none" id="companyEmail" placeholder="you@mail.com" value=""/>
        </div>
        <div>
          <label className="block text-sm font-light mb-1">Phone number*</label>
          <input className="placeholder flex h-10 w-full rounded-md bg-transparent px-3 py-2 text-sm 
           border border-gray-200  font-light outline-none" id="phoneNumber" placeholder="+1 234-567-8901" value=""/>
        </div>
      </div>
      <div>
        <label className="block text-sm font-light mb-1 ">Company size*</label>
        <div className="flex">
          <button type="button" className="flex-1 border border-gray-200 rounded-lg px-4 py-2 bg-transparent hover:bg-[#E6F7FF]">1-250</button>
          <button type="button" className="flex-1 border border-gray-200 rounded-lg px-4 py-2 bg-transparent hover:bg-[#E6F7FF]">251-1000</button>
          <button type="button" className="flex-1 border border-gray-200 rounded-lg px-4 py-2 bg-transparent hover:bg-[#E6F7FF]">1001+</button>
        </div>
      </div>
      <div>
        <label className="text-sm font-light mb-1">Have a message?</label>
        <textarea placeholder="Let us know how we can help" className="w-full text-sm font-light border border-gray-200 rounded-lg px-4
         pt-2  pb-10 bg-transparent min-h-[48px] focus:outline-none " />
      </div>
      <div className="flex justify-end">
        <button type="submit" className="bg-[#00AFFF] text-white px-8 py-2.5 rounded-full text-sm font-light hover:bg-[#0090CC] transition">Continue</button>
      </div>
    </form>
          </div>
        </div>


     </section>

     
     {/* Search */}

      <section className="max-w-8xl mx-auto px-6 md:pt-40 md:px-30 ">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Skillsets by Category</h2>
        <p className="text-gray-600 mb-8">These Skillsets might interest you</p>
        <div className="flex items-center mb-8">
          <div className="flex items-center flex-1 bg-white rounded-full border border-gray-200">
            <img src={searchIcon} alt="search" className="w-6 h-6 ml-4 mr-2" />
            <input
              type="text"
              placeholder="Find talents by skills"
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

        <div className="flex flex-col md:flex-row gap-10">
          {/* Left menu */}
          <div className="flex flex-col gap-4 min-w-[350px]">
            {skillCategories.map((cat, idx) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(idx)}
                className={`text-left text-2xl font-[500] px-2 py-1 rounded transition ${
                  activeCategory === idx
                    ? "text-[#00AFFF] "
                    : "text-gray-400 "
                }`}
              >
                {cat.name}
                {cat.subtitle && (
                  <div className="text-xs font-light text-gray-400">{cat.subtitle}</div>
                )}
              </button>
            ))}
          </div>
          {/* Right grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredSkills.length > 0 ? (
              filteredSkills.map(skill => (
                <div key={skill.title} className="bg-white border border-gray-200 rounded px-6 py-5  flex flex-col gap-2 ">
                  <span className="font-light text-ssm">{skill.title}</span>
                  <span className="flex items-center gap-2 text-sm font-light text-gray-500">
                    <svg width="16" height="16" fill="#02afff" className="inline-block">
                      <path d="M8 8a3 3 0 100-6 3 3 0 000 6zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                    {skill.count} talents available
                  </span>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-gray-400 py-10">No skills found.</div>
            )}
          </div>
        </div>
      </section>


      {/* Trust By Brands */}
      <section className='w-full mt-40'>
           <div className='max-w-8xl mx-auto px-6'>
            <div className=''>
                 <h2 className='md:text-4xl text-2xl font-[400] mb-2.5'>Trusted by Brands & Leading Start-Ups</h2>
                 <div className='md:max-w-[800px]'>
                  <p className='md:text-ssm text-sm  font-light'>HNG is chosen by Brands & Leading Start-Ups to recruit top-tier software development talent,
                     ensuring their teams stay at the forefront of innovation and success. Here's what a few of them have to say...</p>
                 </div>
          
</div>
       {/* grid side */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-10  '>
          <div className='bg-[#F9E0F3] py-10 px-5 rounded '>
            <div className='flex items-center gap-5 mb-5 '>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                className="lucide lucide-building2 mt-1 "><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z">
                  </path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2">
                  </path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4">
                    </path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path>
                    </svg>
                    <p className='text-2xl font-[400]'>Creative Minds</p>
            </div>
            <div className=''>
              <p className='text-sm font-light mb-2.5'>“HNG has provided us with invaluable insights and innovative solution for our projects.”</p>
               <h2 className='text-ssm font-light mb-10'>SAMANTHA LEE, HEAD OF DESIGN</h2>

               <p className='text-sm font-light mb-6'>Results</p>
               <div className='flex justify-between'>
                   <div>
                    <h1 className='text-xl mb-3'>90% faster</h1>
                    <p className='text-sm font-light'>Launch of projects</p>
                   </div>
                   <div>
                    <h1 className='text-xl mb-3'>4.8/5</h1>
                    <p className='text-sm font-light'>Experience Ratings</p>
                   </div>
               </div>
            </div>
          </div>
          {/* 2nd grid */}
           <div className='bg-[#F2FAFC] py-10 px-5 rounded '>
            <div className='flex items-center gap-5 mb-5'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                className="lucide lucide-building2 mt-1 "><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z">
                  </path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2">
                  </path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4">
                    </path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path>
                    </svg>
                    <p className='text-2xl font-[400]'>InnovaTech</p>
            </div>
            <div className=''>
              <p className='text-sm font-light mb-2.5'>“Thanks to HNG, we have been able to streamline our processes and improve our output quality.”</p>
               <h2 className='text-ssm font-light mb-10'>MICHEAL NGUYEN, LEAD SOFTWARE ENGINEER </h2>

               <p className='text-sm font-light mb-6'>Results</p>
               <div className='flex justify-between'>
                   <div>
                    <h1 className='text-xl mb-3'>93% faster</h1>
                    <p className='text-sm font-light'>Launch of projects</p>
                   </div>
                   <div>
                    <h1 className='text-xl mb-3'>4.5/5</h1>
                    <p className='text-sm font-light'>Experience Ratings</p>
                   </div>
               </div>
            </div>
          </div>
          {/* 3rd grid */}
           <div className='bg-[#BAE3F4] py-10 px-5 rounded '>
            <div className='flex items-center gap-5 mb-5'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                className="lucide lucide-building2 mt-1 "><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z">
                  </path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2">
                  </path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4">
                    </path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path>
                    </svg>
                    <p className='text-2xl font-[400]'>MarketSavvy</p>
            </div>
            <div className=''>
              <p className='text-sm font-light mb-2.5'>“HNG's approach has significantly boosted our marketing efforts and engagements rates.”</p>
               <h2 className='text-ssm font-light mb-10'>EMMA JOHNSON, MARKETING DIRECTOR</h2>

               <p className='text-sm font-light mb-6'>Results</p>
               <div className='flex justify-between'>
                   <div>
                    <h1 className='text-xl mb-3'>95% faster</h1>
                    <p className='text-sm font-light'>Launch of projects</p>
                   </div>
                   <div>
                    <h1 className='text-xl mb-3'>4.7/5</h1>
                    <p className='text-sm font-light'>Experience Ratings</p>
                   </div>
               </div>
            </div>
          </div>
           </div>

  </div>
      </section>


   {/* Moving text section */}
    <div className='w-full md:mt-30 mt-15 overflow-hidden'>
      <div>
        <h1 className="animate-marquee-text whitespace-nowrap md:text-6xl text-3xl text-gray-200 font-[500]">
          The Best Talents in Tech Related Fields
        </h1>
      </div>
    </div>


      {/* FAQ Section */}
      <div className='mmax-w-[85%] mx-auto md:mt-40 mt-20 px-6 sm:px-4 md:px-30'>
        <div className='flex flex-col md:flex-row justify-between gap-10'>
          {/* Left: Heading, description, button */}
          <div className='md:w-1/2 mb-8 md:mb-0 flex flex-col items-start text-left'>
            <h2 className='text-3xl md:text-4xl font-bold mb-3'>Frequently Asked <br/> Questions</h2>
            <p className='text-sm text-gray-700 font-light mb-6'>Still have questions that aren't covered? Contact us today<br /> and get the answers you need.</p>
            <Link to="/contact" className="bg-[#01AEFF] text-white text-sm rounded-full px-3.5 py-3 hover:bg-gray-800 transition">Contact Us 
            <img src={rightArrow} alt="Arrow" className="inline-block h-4 w-4 ml-2 invert brightness-200" />
            </Link>
          </div>
              {/* Accordion Section */}
        <div className="max-w-5xl w-full space-y-4">
          {/* FAQ Item 1 */}
          <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-sm cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-sm font-light ">How does HNG hire help companies find top tech talent?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">At HNG hire, we connect businesses 
              with highly skilled, job-ready tech professionals who have completed our intensive training programs. Our candidates 
              have real-world experience in software development, design, product management, and more. We make hiring 
              easy by providing - Pre-vetted professionals with proven skills, flexible hiring options 
              (full-time, contract, or remote), a fast and efficient recruitment process to match you with the right talent</p>
          </details>
          {/* FAQ Item 2 */}
          <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-sm cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-sm font-light leading-tight">How long does it take to hire talent?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">We offer a fast and efficient hiring process.
               Depending on your requirements,
               you can connect with and onboard top talent in as little as a few days.</p>
              
          </details>
          {/* FAQ Item 3 */}
          <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-sm cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-sm font-light">What are the categories that i can hire from?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light text-left">
             We provide access to a wide range of tech talents, including Software Developers, 
             UI/UX Designers, Product Managers, Data Analysts and DevOps Engineers. If you have a 
             specific role in mind, reach out to us to discuss your hiring needs.
            </p>
          </details>
          {/* FAQ Item 4 */}
           <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-sm cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-sm font-light">Can i request a trial period before committing to a hire?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light text-left">
             Yes! We understand the importance of the right fit. Some engagements allow for a
              trial period, so you can assess a candidate's skills before making a long-term commitment.
            </p>
          </details>
          {/* FAQ Item 5 */}
           <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-sm cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-sm font-light">What happens if i'm not satisfied with a hired talent?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light text-left">
              We strive to match you with the best-fit candidates. However, if you're not satisfied,
               we offer support to replace or adjust your hire based on your feedback.
            </p>
          </details>
        
        
        </div>
        </div>
      </div>
         <TopCategoriesSection />
    </section>
  )
}

// Top Categories Section
const topCategories = [
  {
    title: 'Design',
    color: 'bg-[#92E9FD]',
    icon: rocket1,
  },
  {
    title: 'DevOps',
    color: 'bg-[#01AEFF]',
    icon: rocket3,
  },
  {
    title: 'Marketing',
    color: 'bg-[#0E2C58]',
    icon: rocket2,
  },
  {
    title: 'Software',
    color: 'bg-[#01AEFF]',
    icon: rocket,
  },
  {
    title: 'Video Editing',
    color: 'bg-[#0E2C58]',
    icon: rocket8,
  },
  {
    title: 'Product Management',
    color: 'bg-[#92E9FD]',
    icon: rocket9,
  },
];

function TopCategoriesSection() {
  return (
    <section className="w-full py-10 md:mt-30 mt-20">
      <div className="max-w-8xl mx-auto px-6 md:px-30 ">
        <h2 className="text-2xl md:text-3xl font-[450] text-gray-900 mb-2">Harness Exceptional Talent Worldwide!</h2>
        <p className="text-gray-600 mb-8 text-sm md:text-ssm">Discover the extensive network of premier business, design, and technology professionals distributed globally, prepared to take on your critical endeavors.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <h3 className="text-3xl font-[400] text-white text-center mb-2 flex items-start ">{cat.title}</h3>
              <span className="absolute top-85 right-8 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="flex items-center justify-center rounded-full bg-white w-15 h-15">
                  <img src={ArrowUp} alt="arrow" className="w-6 h-6 " />
                </span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hiretalent
