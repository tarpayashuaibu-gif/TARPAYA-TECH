import { Link } from "react-router-dom";
function Home() {
    return (
      <main>
        <h1>TARPAYA TECH</h1>
        <h2>Engineering the Future. Solving Real Problems.</h2>
        <p>
          We are building technology and engineering solutions
          designed to address real challenges in Africa.
        </p>
  
        <Link className="primary" to="/projects">Explore Our Projects ↗</Link>
        <Link className="secondary" to="/store">Visit Our Store ↗</Link>
      </main>
    );
  }
  
  export default Home;