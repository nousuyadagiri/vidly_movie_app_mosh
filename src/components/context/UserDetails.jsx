import { useAppContext } from "./Navbar";


const UserDetails = () => {
    const {user, logout}= useAppContext();
  return (
    <div>
      {user ? (
        <>
            <span>Hello there, {user?.name?.toUpperCase()}</span>
            <button type='button' className='btn btn-sm btn-primary' onClick={logout}>logout</button>
        </>
      ):
      <>
            <p>Please login</p>
            <button type='button' className='btn btn-sm btn-warning text-white'>login</button>
      </>
      }
    </div>
  )
}

export default UserDetails;
