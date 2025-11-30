import { useState } from "react"
import "./App.css"
function App(){
  let [data,setData]=useState({"name":"","email":"","phno":"","dob":"","state":"","gender":"","addr":"","rt":"5","lang":[]})
  let [arr,setArr]=useState([])

  function fun(e){
    setData({...data,[e.target.name]:e.target.value})
  }

  function fun1(e){
    if(e.target.checked){
      data.lang.push(e.target.value)
    }
    else{   
      data.lang.splice(data.lang.indexOf(e.target.value),1)
    }
    setData({...data})
  }

  function add(){
    setArr([...arr,data])
    setData({"name":"","email":"","phno":"","dob":"","state":"","gender":"","addr":"","rt":"5","lang":[]})
  }

  return(
    <div>
      <div className="form">

        <input type="text" name="name" placeholder="Enter the name" value={data.name} onChange={fun}/>
        <input type="text" name="email" placeholder="Enter the email" value={data.email} onChange={fun}/>
        <input type="text" name="phno" placeholder="Enter the phno" value={data.phno} onChange={fun}/>
        <input type="date" name="dob" value={data.dob} onChange={fun}/>

        <select name="state" value={data.state} onChange={fun}>
          <option value="" disabled>--Select--</option>
          <option value="TN">TamilNadu</option>
          <option value="KL">Kerala</option>
          <option value="AN">Andhra</option>
          <option value="TS">Telungana</option>
        </select>

        <div>
          <input type="radio" name="gender" value="male" checked={data.gender==="male"} onChange={fun}/> Male
          <input type="radio" name="gender" value="female" checked={data.gender==="female"} onChange={fun}/> Female
        </div>

        <label>Address:</label>
        <textarea name="addr" cols="20" rows="7" value={data.addr} onChange={fun}></textarea>

        <label>Rating:</label>
        <input type="range" name="rt" value={data.rt} min={1} max={10} onChange={fun}/>
        <span>{data.rt}</span>

        <div>
          <input type="checkbox" value="python" onChange={fun1} checked={data.lang.includes("python")}/> Python
          <input type="checkbox" value="c++" onChange={fun1} checked={data.lang.includes("c++")}/> C++
          <input type="checkbox" value="java" onChange={fun1} checked={data.lang.includes("java")}/> Java
        </div>

        <button onClick={add}>Add</button>
      </div>

      {
        arr.length>0 && 
        <table border={2}>
          <tr>
            <th>Name</th>
            <th>E-Mail</th>
            <th>Phno</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>Address</th>
            <th>Rating</th>
            <th>Language</th>
          </tr>

          {arr.map((obj)=>{
            return(
              <tr>
                <td>{obj.name}</td>
                <td>{obj.email}</td>
                <td>{obj.phno}</td>
                <td>{obj.gender}</td>
                <td>{obj.dob}</td>
                <td>{obj.state}</td>
                <td>{obj.addr}</td>
                <td>{obj.rt}</td>
                <td>{obj.lang.toString()}</td>
              </tr>
            )
          })}
        </table>
      }
    </div>
  )
}

export default App
