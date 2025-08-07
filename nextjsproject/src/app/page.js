"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';

export default function Home() {
  let [nameid,setNmaeid]=useState('')
  let [mailid,setMailid]=useState('')
  let [numid,setNumid]=useState('')
  let [data, setData] = useState([]);
  let [editid,setEditid]=useState(null)

  let savedata=(e)=>{
    e.preventDefault()
    let obj={
      studentname:nameid,
      studentnum:numid,
      studentmail:mailid
    }
    if(editid){
      // update //////
          axios.put(`http://localhost:9000/student/view/update/${editid}`,obj)
          .then((res)=>{
            console.log(res.data)
       
            toast.success("Data update successfully!");
        setMailid("")
        setNmaeid("")
        setNumid("")
        setEditid(null)
        getdata()
          })
          // .catch((err)=>{
          //   toast.error("updated failed")
          //   console.log(err)
          // })
    }
    else{
    axios.post('http://localhost:9000/student/insert',obj)
    .then((res)=>{
      if(res.data.status){
        toast.success("Data saved successfully!");
        setMailid("")
        setNmaeid("")
        setNumid("")
        getdata()
      }
      else{
        toast.error("Failed to save data!");
      }
    })
  }
  }
  let getdata=()=>{
    axios.get('http://localhost:9000/student/view?token=12345')
    .then((res)=>res.data)
    .then((finalres)=>{
      if(finalres.status==0){
  alert(finalres.msg)
      }
      else{
      setData(finalres.data)
    }
    })
    

  }

  let deletedata=(delteid)=>{
    console.log(delteid)
    if(confirm("are you sure")){
    axios.delete(`http://localhost:9000/student/delete/${delteid}`)
    .then((res)=>{
    toast.success(res.data.msg)
    getdata()
    })
  }
  }

  let updatedata=(upid)=>{
    setEditid(upid)
        axios.get(`http://localhost:9000/student/view/${upid}`)
        .then((res)=>res.data)
        .then((finalres)=>{
      setNmaeid(finalres.data.studentname)
      setMailid(finalres.data.studentmail)
      setNumid(finalres.data.studentnum)
        })

  }
useEffect(() => {
  getdata()
},[])



  return (
    <div >
        <ToastContainer />
           <div className="grid grid-cols-[20%_auto] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-50">
            <div className="p-[10px_20px]">
              <h1 className="text-[20px] p-[10px] font-bold text-white">Deatil form</h1>
              <div className=" ">
                <form onSubmit={savedata}>
                  <label>Name</label>
                  <input type="name" name="uname" value={nameid} className="border-[2px] block"
                   onChange={(e)=>{setNmaeid(e.target.value)}}/>
                  <label>mail</label>
                  <input type="email" name="umail" value={mailid} className="border-[2px] block"
                   onChange={(e)=>{setMailid(e.target.value)}}/>
                  <label>Number</label>
                  <input type="number" name="unum" value={numid} className="border-[2px] block"
                   onChange={(e)=>{setNumid(e.target.value)}}/>
                  <button className="bg-[blue] text-white w-[200px] rounded-2xl my-[10px]">
                    {(editid) ? "update" : "submit"}</button>
                </form>
              </div>
            </div>


            <div>
            <div className="overflow-x-auto p-4">
            <h1 className="text-[20px] p-[10px] font-bold text-white">Student Table</h1>
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr className="bg-gradient-to-b from-neutral-600 text-gray-700 uppercase text-sm leading-normal">
          <th className="py-3 px-6 text-left">Sr no</th>
            <th className="py-3 px-6 text-left">Name</th>
            <th className="py-3 px-6 text-left">Number</th>
            <th className="py-3 px-6 text-left">Email</th>
            <th className="py-3 px-6 text-left">Status</th>
            <th className="py-3 px-6 text-center">Edit</th>
            <th className="py-3 px-6 text-center">Delete</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {data.length>=1 ? 
          data.map((item,index)=>{
            return(
          <StudentData key={index} pdata={item} index={index} deletedata={deletedata} updatedata={updatedata} />
                    
          //             <tr className="border-b border-gray-200 hover:bg-gray-50">
          // <td className="py-3 px-6 text-left">1</td>
          //   <td className="py-3 px-6 text-left">hssd</td>
          //   <td className="py-3 px-6 text-left">32323</td>
          //   <td className="py-3 px-6 text-left">g@gmail.com</td>
          //   <td className="py-3 px-6 text-left text-green-500">Active</td>
          //   <td className="py-3 px-6 text-center">
          //     <button className="text-blue-500 hover:underline">Edit</button>
          //   </td>
          //   <td className="py-3 px-6 text-center">
          //     <button className="text-red-500 hover:underline">Delete</button>
          //   </td>
          // </tr>
          )
                    })

        :
        <tr>
          <td colSpan={6}>         no data found
          </td>
 
        </tr>
        }
          
         
        </tbody>
      </table>
    </div>

           </div>
           </div>

    </div>
  );
}


let StudentData=({pdata,index ,deletedata,updatedata})=>{
  console.log(pdata)
  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 bg-gradient-to-r from-blue-200 to-blue-300">
          <td className="py-3 px-6 text-left">{index+1}</td>
            <td className="py-3 px-6 text-left">{pdata.studentname}</td>
            <td className="py-3 px-6 text-left">{pdata.studentnum}</td>
            <td className="py-3 px-6 text-left">{pdata.studentmail}</td>
            <td className="py-3 px-6 text-left text-green-500">Active</td>
            <td className="py-3 px-6 text-center">
              <button onClick={()=>updatedata(pdata._id)} className="text-blue-500 hover:underline">Edit</button>
            </td>
            <td className="py-3 px-6 text-center">
              <button onClick={()=>deletedata(pdata._id)} className="text-red-500 hover:underline">Delete</button>
            </td>
          </tr>
  )
}