import React, { useRef} from 'react'

const ExampleRef = () => {

  const changeRef= useRef(null)

  const changeHandler=(e)=> {
    e.preventDefault();
    const name=changeRef.current.value;
    console.log(name)
  }
  return (
    <div>
        <form onSubmit={changeHandler}>
        <label htmlFor='name'>Name</label>
            <input id='name' type='text'  ref={changeRef}/>
            <button type='submit' className='btn btn-sm btn-primary'>submit</button>
        </form>
    </div>
  )
}

export default ExampleRef;
