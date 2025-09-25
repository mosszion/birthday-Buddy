import React from 'react'


import Person from './person'
const Persons = ({people}) => {
  
  return (
    <div>
      <div style={{margin:'5px', padding:'5px'}}>
        {people.map((person) => {
          const {id} = person
          
          return (
            <Person key={id} person={person}/>
            
          )
        })}
      </div>
      
    </div>
  )
}

export default Persons
