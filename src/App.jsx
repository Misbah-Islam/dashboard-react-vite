import { Routes, Route } from "react-router-dom"
import { useState } from "react"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import Students from "./pages/Students"
import "./index.css"

function App() {

  const [students, setStudents] = useState([])

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }])
  }

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id))
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard students={students} />} />
        <Route path="/students" element={
          <Students 
            students={students}
            addStudent={addStudent}
            deleteStudent={deleteStudent}
          />
        } />
      </Routes>
    </>
  )
}

export default App