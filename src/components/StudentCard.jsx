function StudentCard({ student, deleteStudent }) {
  return (
    <div className="student-card">
      
      <div className="student-info">
        <h3>{student.name}</h3>
        <p>Roll: {student.roll}</p>
        <p>Course: {student.course}</p>
        <p>Reg Date: {student.date}</p>
        <p>Email: {student.email}</p>
      </div>

      <button 
        className="delete-btn"
        onClick={() => deleteStudent(student.id)}
      >
        Delete
      </button>

    </div>
  )
}

export default StudentCard