import {VscGithubAlt} from 'react-icons/vsc'
import {FiInstagram} from 'react-icons/fi'
import {FaTwitter} from 'react-icons/fa'

import './index.css'

const Footer = () => (
  <footer className="footer-container">
    <h1 className="footer-heading">COVID19INDIA</h1>
    <p className="footer-text">
      We stand with everyone fighting on the front lines
    </p>

    <div className="social-icons">
      <VscGithubAlt />
      <FiInstagram />
      <FaTwitter />
    </div>
  </footer>
)

export default Footer
