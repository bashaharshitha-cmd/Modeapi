import React,{useState} from 'react'
import Conformation from './Conformation';
import './Conform.css'

function Conformationmode() {
    const[openmodel,setOpenmodel]=useState(false);
  return (
    <div className="container">
        <div className='hello'>
            <button className="btn" onClick={()=>setOpenmodel(true)}>open</button>
            {openmodel && <Conformation closemodel={setOpenmodel}/>}
        </div>
       
    </div>
  );
};

export default Conformationmode;