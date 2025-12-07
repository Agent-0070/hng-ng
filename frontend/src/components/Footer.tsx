
import { Link } from 'react-router-dom';
import facebook from '../assets/img/fb.svg';
import linkedin from '../assets/img/link.svg'
import twitter from '../assets/img/x.svg';
import instagram from '../assets/img/insta.svg';

const Footer = () => {
  return (
    <section className='w-full bg-black'>
      <div className='bg-black md:px-35 px-4  text-white py-10 md:py-20'>
        <div className=' flex flex-col md:flex-row justify-between md:items-center  gap-6'>
       <div className=''>
       <h1>FOR TALENTS</h1>
       <Link to="/learn"><p className='mt-4 cursor-pointer'>HNG Learn</p></Link>
       <Link to="/internship"><p className='mt-4 cursor-pointer'>HNG Internship</p></Link>
       <Link to="/premium"><p className='mt-4 cursor-pointer'>HNG Network</p></Link>
       <Link to="/Product"><p className='mt-4 cursor-pointer'>HNG Products</p></Link>
       </div>

       {/* second column */}
       <div className='md:-mt-30'>
        <h1 className=' mb-3 font-[400] text-white'>FOR COMPANIES</h1>
        <p>Hire Talents</p>
       </div>

         {/* third column */}
         <div className='md:-mt-30'>
            <h1 className=' mb-3 font-[400] text-white'>LEGAL</h1>
            <p className='text-ssm mb-2.5 '>Privacy Policy</p>
            <p className='text-ssm '>Terms of Service</p>
         </div>

            {/* fourth column */}
            <div className='md:-mt-20'>
                <h1 className=' mb-3 font-[400] text-white'>Support</h1>
                <p className='text-ssm mb-2.5'>Blog</p>
                <p className='text-ssm mb-2.5'>Help Center</p>
                <p className='text-ssm mb-2.5'>FAQs</p>
                <p className='text-ssm '>support@hng</p>
            </div>
      </div>
      <div className='flex flex-col md:flex-row justify-between mt-25'>
       <div>
        <p className=''>© 2025 HNG Tech Limited. All rights reserved.</p>
       </div>

       <div>
        <div className='flex flex-row gap-3 cursor-pointer mt-3'>
         <div>
          <Link to=''><img src={facebook} alt='facebook' className='h-7 w-7' /></Link>
         </div>
         <div>
          <Link to=''><img src={linkedin} alt='inlinked' className='h-7 w-7' /></Link>
         </div>
         <div>
          <Link to=''><img src={twitter} alt='twitter' className='h-7 w-7' /></Link>
         </div>
          <div>
            <Link to=''><img src={instagram} alt='instagram' className='h-7 w-7' /></Link>
         </div>
        </div>
        
       </div>
      </div>
      <hr className='mt-10 mb- border border-gray-300' />
      <div className='text-center mt-2'>
           <h1 className='md:text-[110px] text-[30px] font-bold'>HNG: Empowering Tech</h1>
      </div>
      </div>
 
     
    </section>
  )
}

export default Footer