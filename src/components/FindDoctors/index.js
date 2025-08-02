import {Component} from 'react'

import ListItem from '../ListItem'

import { PiHeartBold } from "react-icons/pi";
import { FaPerson } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";
import { LiaCertificateSolid } from "react-icons/lia";
import './index.css';

const initialDoctorsList = [
    {
        id: 1,
        url: 'https://static.toiimg.com/imagenext/toiblogs/photo/blogs/wp-content/uploads/2023/06/Dr-Ramakanta-Panda-worlds-leading-cardiac-surgeon-and-head-of-Mumbais-Asian-Heart-Institute..jpg',
        name: 'Dr. Ramakanta Panda',
        status: 'Available',
        rating: '4.9',
        specialization: 'Cardiologist',
        location: '	Asian Heart Institute Asian Hospitals',
        experence: '50 years experience',
        consulationfee: '$500 consulation'
    },
    {
        id: 2,
        url: 'https://assets.kimshospitals.com/images/doctors/1h7a0238_1577438836.jpg',
        name: 'Dr. Subhash Kaul',
        status: 'Available',
        rating: '4.4',
        specialization: 'Neurologist',
        experence: '30 years experience',
        location: 'Kim’s Hospital',
        consulationfee: '$300 consulation'

    },
    {
        id: 3,
        url: 'https://imagesx.practo.com/providers/dr-p-madan-mohan-rao-pediatrician-hyderabad-59f9c61b-02d4-41e8-8f29-58890ee15a62.jpg?i_type=t_70x70-2x-webp',
        name: 'Dr. P. Madan Mohan Rao',
        status: 'Available',
        rating: '4.9',
        specialization: 'Pediatrician',
        location: 'Rainbow Children’s Hospital',
        experence: '20 years experience',
        consulationfee: '$200 consulation'  
    },
    {
        id: 4,
        url: 'https://imagesx.practo.com/providers/dr-krishna-kiran-eachempati-orthopedic-surgeon-hyderabad-fb73fe1a-e3c9-4628-9f7d-fc06ff06c263.jpg?i_type=t_70x70-2x-webp',
        name: 'Dr. Krishna Kiran Eachempati',
        status: 'Unavailable',
        specialization: 'Orthopedic Surgeon',
        rating: '4.9',
        location: 'Apollo Hospitals',
        experence: '15 years experience',
        consulationfee: '$400 consulation'
    },
    {
        id: 5,
        url: 'https://imagesx.practo.com/providers/dr-navya-chowdary-dermatologist-hyderabad-23d100f0-a2cd-446d-9cd0-e3d3bd57c883.jpg?i_type=t_70x70-2x-webp',
        name: 'Dr. Navya Chowdary',
        status: 'Available',
        rating: '4.8',
        specialization: 'Dermatologist',
        location: 'Care Hospital',
        experence: '10 years experience',
        consulationfee: '$150 consulation'
    },
    {
        id: 6,
        url: 'https://lirp.cdn-website.com/69c0b277/dms3rep/multi/opt/Dr.+Mounika+Jetti+-+best+female+general+physician+Hyderabad+-+good+md+general+physician+in+India-1920w.jpg',
        name: 'Dr. Saritha Kumar',
        status: 'Available',
        rating: '4.7',
        specialization: 'Gynecologist',
        location: 'Max Care Hospital',
        experence: '12 years experience',
        consulationfee: '$250 consulation'
    }
]


class  FindDoctors extends Component {
    state = {
        doctorsList: initialDoctorsList,
        searchInput: '',
        specializationinput: 'All Specialization',
    }

   
    getfilteredDoctorsList = () => {
        const {doctorsList, searchInput,specializationinput} = this.state
        const lowerCaseSearchInput = searchInput.toLowerCase()
        const lowerCaseSpecializationInput = specializationinput.toLowerCase()
        const filteredDoctorsList = doctorsList.filter(doctor => {
            const isNameMatch = doctor.name.toLowerCase().includes(lowerCaseSearchInput)
            const isSpecializationMatch = doctor.specialization.toLowerCase().includes(lowerCaseSpecializationInput) || specializationinput === 'All Specialization'
            return isNameMatch && isSpecializationMatch
        })  
        return filteredDoctorsList
    }
 
    onChangeSlect = event => {
        this.setState({specializationinput: event.target.value})
    }

    onChangeInput = event => {
        this.setState({searchInput: event.target.value})
    }
    render(){
    const {searchInput,specializationinput} = this.state
    const filteredDoctorsList = this.getfilteredDoctorsList()

        return(<div className="findappContainer">
    <div className='bannarcontainer'>
        <h1 className='headingbaner'>Your Health, Our Priority</h1>
      <p className='parabanner'>Book appointments with top-rated doctors in your area. Quality </p> 
      <p className='parabanner'> healthcare made simple and accessible.</p>
      <div className='bannerdiv'>
         <div className='bannerdiv1'>
             <p className="logoparaimg"> <PiHeartBold/> </p>
            <h1 className="headnmber500">500+</h1>
            <p className="500para">Expert Doctors</p>
            </div> 
              <div className='bannerdiv1'>
           <p className="logoparaimg">  <FaPerson/></p>
            <h1 className="headnmber500">10k+</h1>
            <p className="500para">Happy Patients</p>
            </div> 
             
             <div className='bannerdiv1'>
           <p className="logoparaimg"> <IoTime/></p>
            <h1 className="headnmber500">24/7</h1>
            <p className="500para">Support</p>
            </div>
            <div className='bannerdiv1'>
           
           <p className="logoparaimg"> < LiaCertificateSolid/></p>
            <h1 className="headnmber500">15+</h1>
            <p className="500para">Specializations</p>
            </div>
            </div>
        </div>
        <div className="input-container">
            <input type='search' onChange={this.onChangeInput} onClick={this.onClickInput} value={searchInput} placeholder='Search doctors by name or specialization...' className="inputsarch"/>
            <select className='selectinput' onChange={this.onChangeSlect} value={specializationinput}>
            <option value="All Specialization">All Specialization</option>
            <option value="Cardiologist">Cardiologist</option>
            <option value="Neurologist">Neurologist</option>
            <option value="Pediatrician">Pediatrician</option>
            <option value="Orthopedic Surgeon">Orthopedic Surgeon</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Gynecologist">Gynecologist</option>
            </select>
        </div>
        <div  className='countcontainer'>
         <h1 className='avaiableheading'>Available Doctors</h1>
         <p className='countpara'>{filteredDoctorsList.length} doctors found</p>
        </div>
       <ul className='doctorslist'>
     {filteredDoctorsList.map(eachDoctor => (
    <ListItem key={eachDoctor.id} detaileachdocotor={eachDoctor} />
  ))}
</ul>

    </div>)
    }
}


export default FindDoctors;