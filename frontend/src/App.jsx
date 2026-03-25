import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [students, setStudents] = useState([])

  useEffect(() => {
    axios.get("/students")
      .then((response) => {
        setStudents(response.data)
      })
      .catch((error) => {
        console.error("Error fetching students:", error)
      })
  }, [])

  return (
    <>
      <h1>my team</h1>

      <p>Students: {students.length}</p>

      {
        students.map((student, index) => (
          <div key={student.id || index}>
            <h2>{student.name}</h2>
            <p>{student.passion}</p>
          </div>
        ))
      }
    </>
  )
}

export default App