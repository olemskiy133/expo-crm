import { useState } from 'react';
import Scanner from './pages/Scanner';
import CRM from './pages/CRM';
import './style.css';

export default function App(){
 const [tab,setTab]=useState('scan');
 return(
  <>
   {tab==='scan'?<Scanner/>:<CRM/>}
   <div className="tabbar">
    <button onClick={()=>setTab('scan')}>📷</button>
    <button onClick={()=>setTab('crm')}>📇</button>
   </div>
  </>
 )
}
