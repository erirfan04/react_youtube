
function NameList() {

  const names = ['Bruce', 'Clark', 'Diana', 'Allen']
  const persons = [
    {
      id: 1,
      name: 'Bruce',
      age: 30,
      skill: 'React'
    },
    {
      id: 2,
      name: 'Clark',
      age: 25,
      skill: 'Angular'
    },
    {
      id: 3,
      name: 'Diana',
      age: 28,
      skill: 'Vue'
    }
  ]
 const nameList = names.map((name, index) => <h2 key={index}>{index} {name}</h2>)

  const personList = persons.map((person) => (
    <h2 key={person.id}>
    {person.id}  {person.name} is {person.age} years old and is skilled in {person.skill}
    </h2>
  ))

  return <div>
    
    {nameList}
    {personList}
    
    </div>
}

export default NameList;