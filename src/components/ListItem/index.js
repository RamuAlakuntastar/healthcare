import './index.css'
import {Link} from 'react-router-dom';  
import { FaStar,FaClock } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FiDollarSign } from "react-icons/fi";

const ListItem = (props) => {
    const { detaileachdocotor } = props;
    const { url,id,name, specialization,   experence,  location, rating,consulationfee } = detaileachdocotor;
     return (<list className="listiteamcontainer">
        <img src={url} alt="doctor" className="listitemimage" />
        <div className='listcontainerheading'>
            <h1 className='headname'>{name}</h1>
            <p className='pararating'><span className='star'><FaStar /></span>{rating}</p>      
           </div>
           <div className='listcontainerstatus'>
        <p className='paraconsu'>{specialization}</p>
        <p className='paraconsultation'><FaLocationDot/>{location}</p>   
        <p className='paraconsultation'><FaClock />{ experence}</p>
        <p className='paraconsultation'><FiDollarSign />{consulationfee}</p>
        <hr/>
       <Link className="linkline"   to={`/doctor/${id}`}
  state={{
    name: detaileachdocotor.name,
    specialization: detaileachdocotor.specialization,
    rating: detaileachdocotor.rating,
    location: detaileachdocotor.location,
    url: detaileachdocotor.url,
    experence: detaileachdocotor.experence
  }}> <button type='button' className='buttonclick'>Book Appointment</button></Link>
        </div>
     </list>)
    }

export default ListItem;