import React,{useState, useEffect} from 'react'
import { data } from './../data';
import axios from 'axios';
import { useGloablContext } from '../../AppContext';

const Example = () => {
    const [people, setPeople] = useState(data);
    const [userData, setUserData] = useState([]);
    const [showAlert, setShowAlert] = useState(false);
    const {name}= useGloablContext();
    console.log(name)
    const deletePerson = (id) => {
      const newPeople = people.filter((person) => person.id !== id);
      setPeople(newPeople);
    };
  
    const clearAllItems = () => {
      setPeople([]);
    };
  
    const url = "https://jsonplaceholder.typicode.com/users";

    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch(url);
          const data = await response.json();
          setUserData(data);
        } catch (error) {
          console.log(error);
        }
      };
      fetchData();
      // axios.get("https://jsonplaceholder.typicode.com/users").then((data) => {
      //   console.log(data);
      //   setUserData(data?.data);
      // });
    }, []);

    
  
    return (
      <div>
        {showAlert && <Alert />}
        <button type="button" onClick={()=> setShowAlert(!showAlert)}>
          button
        </button>
  
        {people.map((person) => {
          const { id, name } = person;
  
          return (
            <div key={id}>
              <h4>{name}</h4>
              <button type="button" onClick={() => deletePerson(id)}>
                delete
              </button>
            </div>
          );
        })}
  
        <button type="button" className="my-4" onClick={clearAllItems}>
          Clear All
        </button>
        <div>
          {userData.map((user) => {
            const { name, email, username, id } = user;
  
            return (
              <div key={id}>
                <h1>{name}</h1>
                <p>{email}</p>
                <span>{username}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
}

const Alert = () => {
    return <div className="alert alert-danger">This is Error Alert!</div>;
  };
  

export default Example
