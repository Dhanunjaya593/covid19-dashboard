import {Link} from 'react-router-dom'

import './index.css'

const Header = () => (
  <>
    <nav className="nav-container">
      <Link to="/">
        <h1 className="heading">
          COVID19<span className="span">INDIA</span>
        </h1>
      </Link>

      <div className="list-of-items">
        <Link to="/">
          {' '}
          <li style={{color: 'white'}}>Home</li>
        </Link>
        <Link to="/about">
          <li style={{color: 'white'}}>About</li>
        </Link>
      </div>
    </nav>
  </>
)
export default Header
