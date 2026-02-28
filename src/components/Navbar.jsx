import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="navbar">
      <h2>Dashboard</h2>
      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/students">Students</Link>
      </div>
    </div>
  )
}

export default Navbar