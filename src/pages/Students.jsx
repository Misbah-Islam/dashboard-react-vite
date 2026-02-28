import { useState } from "react"
import StudentCard from "../components/StudentCard"

function Students({ students, addStudent, deleteStudent }) {

  const [form, setForm] = useState({
    name: "",
    roll: "",
    course: "",
    date: "",
    email: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.roll || !form.course) return
    addStudent(form)
    setForm({ name: "", roll: "", course: "", date: "", email: "" })
  }

  return (
    <div className="students-page">

      <form onSubmit={handleSubmit} className="form">

        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="roll"
          placeholder="Roll Number"
          value={form.roll}
          onChange={handleChange}
        />

        <select
          name="course"
          value={form.course}
          onChange={handleChange}
        >
          <option value="">Select Course</option>
          <option>Web Development</option>
          <option>App Development</option>
          <option>Full Stack</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <button type="submit">Add Student</button>
      </form>

      <div className="student-list">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            deleteStudent={deleteStudent}
          />
        ))}
      </div>

    </div>
  )
}

export default Students