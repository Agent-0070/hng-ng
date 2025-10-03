import uniimage from '../assets/img/uniimage.png';
import hngDivArrow from '../assets/img/hngDivArrow.svg';
import background1 from '../assets/img/background1.svg';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import messagechat from '../assets/img/messagechat.svg';
import messagebag from '../assets/img/Messagebag.svg';
import partnerhand from '../assets/img/partnerhand.svg';
import letsBeginArrow from '../assets/img/letsBeginArrow.svg';
import hndtorightarrow from '../assets/img/hndtorightarrow.svg';
import flashHNGicon from '../assets/img/flashHNGicon.svg';


const cardData = [
  {
    icon: messagechat,
    title: 'UI/UX Design',
    desc: 'Enhance user experiences and captivate your audience with our UI/UX designers.',
    link: '/hire',
    linkText: 'START HIRING',
    iconAlt: 'Messagechat',
  },
  {
    icon: messagebag,
    title: 'Front End\nDevelopment',
    desc: 'Hire FE Devs that help you deliver seamless and engaging user interfaces that leave a lasting impression on your USers',
    link: '/hire',
    linkText: 'START HIRING',
    iconAlt: 'Messagebag',
  },
  {
    icon: partnerhand,
    title: 'Back End\nDevelopment',
    desc: 'Hire Back End devs that enhance performance, security, and overall efficiency to deliver robust and reliable digital solutions.',
    link: '/hire',
    linkText: 'START HIRING',
    iconAlt: 'Partnerhand',
  },
  {
    icon: messagechat,
    title: 'Mobile Development',
    desc: 'Amplify your reach, engage users on-the-go, and stay ahead in the dynamic world of mobile applications.',
    link: '/hire',
    linkText: 'START HIRING',
    iconAlt: 'Product Management',
  },
  {
    icon: messagebag,
    title: 'Product Management',
    desc: 'rom initiation to completion, our experts ensure efficient workflows, timely deliveries, and successful outcomes for your endeavors.',
    link: '/hire',
    linkText: 'START HIRING',
    iconAlt: 'Mobile Development',
  },
  {
    icon: partnerhand,
    title: 'Marketing',
    desc: 'From strategic campaigns to compelling content, our experts drive brand awareness, engagement, and ultimately, your business success.',
    link: '/hire',
    linkText: 'START HIRING',
    iconAlt: 'QA & Testing',
  },
  {
    icon: messagechat,
    title: 'Video Editing',
    desc: 'Elevate your content with visually compelling narratives, ensuring that your message resonates and captivates your audience.',
    link: '/hire',
    linkText: 'START HIRING',
    iconAlt: 'DevOps & Cloud',
  },
];

const CARDS_PER_PAGE = 3;

const ForClientSection = () => {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(cardData.length / CARDS_PER_PAGE);
  const pagedCards = cardData.slice((page - 1) * CARDS_PER_PAGE, page * CARDS_PER_PAGE);

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));
  const handlePage = (n: number) => setPage(n);

  return (
    <section>
    <div className='flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 w-full max-w-8xl mt-20 md:mt-40 px-4'>
            <div className='relative w-full max-w-xl xs:max-w-sm md:w-[500px] md:h-[600px] rounded-3xl overflow-hidden flex-shrink-0 mb-6 md:mb-0'>
              <img src={uniimage} alt="Talent" className="w-full h-full object-cover md:w-[900px]"/>

            </div>
            <div className="flex-1 text-left max-w-3xl p-6">
              <h2 className="text-3xl md:text-6xl font-bold">
                What Unique advantage <br className="hidden md:block"/> does HNG internship <br className="hidden md:block"/> offer Clients?
              </h2>
              <p className='mt-3 text-base md:text-ssm font-light text-gray-600'>
                We empower your projects with our unique approach to talent sourcing. Our <br className="hidden md:block"/> internship cultivates skills
                 and builds networks for over 2 months and is <br className="hidden md:block"/> specifically designed for individuals with prior knowledge.
                  Through meticulous <br className="hidden md:block"/> talent selection via rigorous tasks and collaborative assessments, we ensure that <br className="hidden md:block"/> only
                   the best emerge, ready to contribute practical expertise to your projects.
              </p>
                <div className='mt-6 bg-[#01AEFF] rounded-full flex items-center border border-[#AEDFFF] w-40 justify-center'>
                    <a href='' className='px-3 py-2 text-white font-light flex items-center space-x-2'>
                        <span className=''>Hire Talents</span>
                        <img src={hngDivArrow} alt="Contact Arrow" className='h-4 w-5 text-white' />
                    </a>
                </div>
               
          </div>
   </div>

     {/* mission empowering */}

     <div className='max-w-4xl mx-auto mt-16 md:mt-45 flex flex-col items-center text-center px-4'>
        <h3 className='text-xl md:text-3xl font-bold p-6'>We're on a mission to empower businesses by providing <br className="hidden md:block"/>
             access to job-ready Talents equipped with the skills and <br className="hidden md:block"/>
              expertise their business or product needs!</h3>

        <p className='mt-3 text-base md:text-xl text-gray-700'>
          But here's the twist—our secret sauce lies in providing clients unparalleled access to a talent pool <br className="hidden md:block"/>
            meticulously nurtured and developed. These individuals seamlessly integrate into your operations,<br className="hidden md:block"/>
            bringing a unique blend of skills and expertise to elevate your projects.
        </p>

        {/* Second Hire Talents button centered */}
        <div className='mt-4 flex justify-center w-full'>
          <div className='bg-[#01AEFF] rounded-full flex items-center border border-[#AEDFFF] w-40 justify-center'>
             <Link to='/hire' className='px-3 py-2 text-white font-light flex items-center space-x-2'>
                <span>Hire Talents</span>
                <img src={hngDivArrow} alt="Contact Arrow" className='h-4 w-5 text-white' />
            </Link>
          </div>
        </div>
     </div>

     {/* why HNG ? */}
    <div
      className=' max-w-8xl mx-auto mt-20 md:mt-40 px-4 sm:px-4 lg:px-26 '
      style={{ backgroundImage: `url(${background1})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}
    >
        <h4 className='text-xl font-semibold mb-7'>Why HNG Tech?</h4>
        <h1 className='text-3xl md:text-5xl font-bold mb-7'>BECAUSE WE HAVE THE TALENTS YOU NEED!</h1>
        <p className='mb-8 font-semibold'>HNG delivers talents to clients with precision-matched skills, ensuring an exact fit for your project needs!</p>


      <div className='flex flex-col items-center md:grid md:grid-cols-3 gap-8 md:gap-8 my-10 '>
        {pagedCards.map((card, i) => (
                <div key={i} className='bg-white p-4 md:py-10 md:px-12 rounded-xl shadow-md flex flex-col items-center text-center mb-4 md:mb-0 max-w-sm w-full mx-auto'>
            <div className='bg-[#EFF7FE] rounded-xl flex items-center justify-center w-16 h-16 my-4'>
              <img src={card.icon} alt={card.iconAlt} className='h-11 w-11' />
            </div>
            <h1 className='text-4xl font-bold mb-4' style={{ whiteSpace: 'pre-line' }}>{card.title}</h1>
            <p className='text-gray-700 mb-4 text-ssm'>{card.desc}</p>
            <Link to={card.link}>
              <span className='text-xl font-semibold underline underline-offset-4 text-black '>{card.linkText}</span>
              <img src={letsBeginArrow} alt="Hire UI/UX Designers" className='h-4 w-4 inline-block ml-1' />
            </Link>
          </div>
        ))}
      </div>

  {/* Pagination Controls */}
  <div className='flex justify-end items-center gap-2 mt-6 mb-19 cursor-pointer'>
        <button onClick={handlePrev} disabled={page === 1} className={`px-4 py-2.5 rounded cursor-pointer ${page === 1 ? 'bg-transparent text-gray-400' : 'bg-gray-200 text-white'}`}>&lt;</button>
        {Array.from({ length: totalPages }, (_, idx) => (
          <button
            key={idx + 1}
            onClick={() => handlePage(idx + 1)}
            className={`px-4 py-2.5 rounded cursor-pointer ${page === idx + 1 ? 'bg-transparent text-black' : 'bg-black text-white border'}`}
          >
            {idx + 1}
          </button>
        ))}
        <button onClick={handleNext} disabled={page === totalPages} className={`px-4 py-2.5 rounded cursor-pointer text-white hover:text-[#00AFFF] ${page === totalPages ? 'bg-gray-200 text-gray-400' : 'bg-transparent text-black '}`}>&gt;</button>
      </div>

    </div>

    {/* No limit on the number of talents you can hire */}
    <div>
        <div className='max-w-8xl mx-auto mt-20 md:mt-40 px-4 sm:px-4 lg:px-26 text-center'>
            <h1 className='text-3xl md:text-5xl font-bold mb-3'>No Limit, No Boundaries</h1>
            <div className='flex flex-row items-center justify-center gap-4'>
                <img src={hndtorightarrow} alt='' className='h-12 w-12' />
                <p className='text-3xl md:text-5xl text-[#00AFFF] font-bold'>Hire global talents</p>
                <img src={flashHNGicon} alt='' className='h-12 w-12 ' />
            </div>
        </div>
    </div>
   

    
  </section>
  );
}

export default ForClientSection;
