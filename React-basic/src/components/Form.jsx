import React, { useState } from 'react'
import { data } from './data';

const frameworks = ["react", "vue", "next", "bootstrap"];

const Form = () => {
    const [name, setName]= useState("");
    const [users, setUsers]= useState(data);
    const [framework, setFramework]=useState("react")
    const [shipping, setShipping]= useState(false);

    const handleFramework=(e)=> {
        setFramework(e.target.value);
    }

    const handleShipping=(e)=> {
        console.log(e.target.checked)
        setShipping(e.target.checked);
    }

    const changeHandler=(e)=> {
        setName(e.target.value);
    }
    const formSubmit=(e)=> {
        e.preventDefault();
        if(!name) return;
        const fakeID= Date.now();
        const newUsers= {id:fakeID, name};
        const updateUsers = [...users, newUsers];
        setUsers(updateUsers);

        setName("");

    }
    const removePerson=(id)=> {
        const updateUsers= users.filter((personId)=> personId.id !== id);
        setUsers(updateUsers);
    }
  return (
    <div>
      <form onSubmit={formSubmit}>
        <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">Name</label>
            <input type="text" value={name} className="form-control" id="exampleFormControlInput1" onChange={changeHandler} />
            <button className='d-grid btn btn-primary' type='submit'>submit</button>
        </div>
      </form>
      <br />
      <br />
      <br />
      <h3 className='mb-4'>Users</h3>
      {users.map((person)=> {
        const {id, name}= person
        return <div key={id}>
            <h5>{name}</h5>
            <button type='button' className='btn btn-sm btn-danger' onClick={()=> removePerson(id)}>delete</button>
        </div>
      })}
      <br />
      <br />
      <br />
      <label htmlFor='framework'>Frameworks</label>
      <select value={framework} name='framework' id='framework' onChange={handleFramework}>
        {frameworks.map((framework)=> {
            return <option key={framework}>{framework}</option>
        })}
      </select>
      <br />
      <br />
      <br />
      <label htmlFor='shipping'>Free shipping</label>
      <input name='shipping' type='checkbox' id='shipping' checked={shipping} onChange={handleShipping}/>
    </div>
  )
}

export default Form
