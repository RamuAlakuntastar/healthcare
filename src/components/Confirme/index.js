import { GiConfirmed } from "react-icons/gi";
import './index.css'


const Confirme = () => (<div className="bg-container">
    <h1 className="right"><GiConfirmed /></h1>
    <h1 className="headinglast">Appointment Confirmed!</h1>
    <p className="paragraph">Your appointment has been successfully booked. You will receive a confirmation email shortly.</p>
</div>)


export default Confirme