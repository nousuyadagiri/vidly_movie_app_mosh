import React, { useState } from 'react'


const Checkbox = () => {
  let data = ["apple","banana","orange"]

  const [formData,setFormData] = useState(data);

    const [form,setForm] = useState({
      apple:false,
      banana:false,
      orange:false
    })
    const handleChange =(e)=>{

      const {name,checked} = e.target

      return setForm((prevForm)=>{
        return {...prevForm, [name]:checked}
      
      })
    }
    const removeItem=(item)=> {
      const newData= formData.filter((eachItem)=> eachItem 
      !== item);

      setFormData(newData);
    }
    console.log(form)
    return (
      <>
      <ul>
      {formData.map((item)=>{
        return (
          <div key={item}>
              <input type="checkbox" checked={form[item]} name={item} onChange={handleChange} />
              <span>{item}</span>
             {form[item] && <button type='button' onClick={()=> removeItem(item)}>delete</button> }
          </div>
        )
      })}
      </ul>
      </>
    );
}

export default Checkbox
