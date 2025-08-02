import {Link} from 'react-router-dom'
import './index.css'


const Header = () => (<nav className="headercontainer">
    <div className="logocontainer"> 
        <img src="https://res.cloudinary.com/dune02pvg/image/upload/v1754038419/health-care-professional-vector_23-2147498612_izhznm.jpg"  alt="cross" className='logo'/>
     <div className='logoheadingContainer'>
        <h1 className='logoheading'>HealthCare+</h1>
        <p className='logopara'>Book Appointments Easily</p>
        </div>  </div>
        <ul className='navlist'>
           <Link className='linkline' to="/"> <li className='navitem1'>Find Doctors</li></Link>
          <Link className='linkline'  to="/about">  <li className='navitem2'>About</li></Link>
            <Link className='linkline'  to="/contact"><li className='navitem3'>Contact</li></Link>
            </ul>
    </nav>)

export default Header