import {useState} from 'react';
import axios from 'axios';

const api=axios.create({baseURL:'http://localhost:5000'});

export default function Scanner(){
 const [file,setFile]=useState();
 const [data,setData]=useState({});
 const scan=async()=>{
  const fd=new FormData();
  fd.append('image',file);
  const res=await api.post('/scan',fd);
  setData(res.data.parsed);
 }
 const save=()=>api.post('/contacts',data);
 return(
  <div className="screen">
   <input type="file" onChange={e=>setFile(e.target.files[0])}/>
   <button onClick={scan}>Scan</button>
   <input value={data.name||''} onChange={e=>setData({...data,name:e.target.value})}/>
   <button onClick={save}>Save</button>
  </div>
 )
}
