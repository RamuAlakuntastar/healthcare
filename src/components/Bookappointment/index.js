import { useLocation ,Link} from 'react-router-dom';
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoPerson } from "react-icons/io5";
import { CiCalendar } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { TfiEmail } from "react-icons/tfi";
import { FaStar,FaClock } from "react-icons/fa";
import { FcPaid } from "react-icons/fc";
import { LiaCertificateSolid } from "react-icons/lia";
import './index.css';

const Bookappointment = () => {
  const location = useLocation();
  const { name, specialization, rating, url, experence } = location.state || {};
    return (
    <div className="containerbook">
     <Link to="/" className='linkline' ><p className='backpara'><span className='span'><IoMdArrowRoundBack /></span>Back to doctors</p></Link>
      <div className='bookappointmentcarddetails'>
        <div className='cardcontainer'>
        <div className='card1'>
       <img src={url} alt="Doctor" className='doctorimage' />
       <div className='card3'>
        <div className='card4'>
          <h1 className='card4head'>{name}</h1> <p className='card4para'>Available Today</p>
          </div>
          <p className='paraconsu'>{specialization}</p>
          <div className='card4'>
            <p className='parastarcard4'><span className='spanstarcard4'><FaStar/></span>{rating}rating</p> 
            <p className='parastarcard4'><FaClock/>{experence}</p>
          </div>
         <p className='parastarcard5'><span className='spanblue'><LiaCertificateSolid /></span> Education</p>
         <p className='para10'>MD from University of California</p>
         <p className='parastarcard5'><span className='spanblue'><CiCalendar /></span>Working Days</p>
         <p className='para10'>Monday, Tuesday, Wednesday, Thursday, Friday</p>
       </div>
        </div>
        <div className='card6'><h1 className="card6head">About {name}</h1>
        <p className='card6para'>{name} is a board-certified {specialization} with expertise in medical and cosmetic {specialization},
          treating various skin conditons ans providing aesthetic treatments.
        </p>
        </div>
        <div className='card7'>
       <h1 className='card6head'>Weekiy Schedule</h1>
        <div className='card8'>
          <div className='card9'>
            <h1 className='headcard9'>Monday</h1>
            <div className='card10'>
              <p className='paracard10'>10:00</p>
              <p className='paracard10'>11:00</p>
              <p className='paracard10'>14:00</p>
              <p className='paracard10'>15:00</p>
              <p className='paracard10'>16:00</p>
              
            </div>
          </div>
         <div className='card9'>
            <h1 className='headcard9'>Tuesday</h1>
            <div className='card10'>
              <p className='paracard10'>10:00</p>
              <p className='paracard10'>11:00</p>
              <p className='paracard10'>14:00</p>
              <p className='paracard10'>15:00</p>
              
            </div>
          </div>
 <div className='card9'>
            <h1 className='headcard9'>Wednesday</h1>
            <div className='card10'>
              <p className='paracard10'>10:00</p>
              <p className='paracard10'>11:00</p>
              <p className='paracard10'>14:00</p>
              <p className='paracard10'>15:00</p>
              <p className='paracard10'>16:00</p>
              
            </div>
          </div>
        <div className='card9'>
            <h1 className='headcard9'>Thursday</h1>
            <div className='card10'>
              <p className='paracard10'>10:00</p>
              <p className='paracard10'>14:00</p>
              <p className='paracard10'>15:00</p>
              <p className='paracard10'>16:00</p>
            </div>
          </div>
 <div className='card9'>
            <h1 className='headcard9'>Friday</h1>
            <div className='card10'>
              <p className='paracard10'>10:00</p>
              <p className='paracard10'>11:00</p>
              <p className='paracard10'>14:00</p>
              <p className='paracard10'>15:00</p>
            </div>
          </div>
        </div>
        </div>
        </div>
        <form className='card2'>
          <h1 className='headbook'>Book Appointment</h1>
          <div className='patientcontainer'>
            <label htmlFor='patient' className="labelName"><IoPerson />Patient Name</label>
            <input type='text' placeholder='Enter Your Full Name' id="patient"  className="inputpatient"/>
          </div>
           <div className='patientcontainer'>
            <label htmlFor='email' className="labelName"><TfiEmail />Email Address</label>
            <input type='email' placeholder='Enter Your email address' id="email"  className="inputpatient"/>
          </div>
           <div className='patientcontainer'>
            <label htmlFor='pre' className="labelName"><SlCalender />Preferred Date</label>
            <input type='date' id="pre"  className="inputpatient"/>
          </div>
          <div className='patientcontainer'>
            <label htmlFor='time' className="labelName"><FaClock />Preferred Time</label>
            <input type='time' id="time"  className="inputpatient"/>
          </div>
          <div className='free'><span className='one'><FcPaid />Consulation Fee</span> <span>$180</span></div>
        <Link to="/conformed" className='linkline'>  <button type='submit' className='buttonbutton'>Book Appointment</button></Link>
        </form>
      </div>
      </div>
  );
}
export default Bookappointment;
