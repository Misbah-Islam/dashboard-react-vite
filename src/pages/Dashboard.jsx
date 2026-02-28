import Card from "../components/Card"

function Dashboard({ students }) {

  const total = students.length
  const web = students.filter(s => s.course === "Web Development").length
  const app = students.filter(s => s.course === "App Development").length
  const full = students.filter(s => s.course === "Full Stack").length

  return (
    <div className="dashboard">
      <Card title="Total Students" value={total} />
      <Card title="Web Development" value={web} />
      <Card title="App Development" value={app} />
      <Card title="Full Stack" value={full} />
    </div>
  )
}

export default Dashboard