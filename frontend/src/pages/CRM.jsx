import {useEffect,useState} from 'react';
import axios from 'axios';
const api=axios.create({baseURL:'http://localhost:5000'});

export default function CRM(){
 const [list,setList]=useState([]);
 useEffect(()=>{api.get('/contacts').then(r=>setList(r.data))},[]);
 return(
  <div className="screen">
   {list.map(c=><div key={c._id}>{c.name}</div>)}
  </div>
 )
}
