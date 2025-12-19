import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Footer from '../Footer'
import './index.css'

class AboutRoute extends Component {
  state = {
    isLoading: true,
    faqsList: [],
  }

  componentDidMount() {
    this.getFaqs()
  }

  getFaqs = async () => {
    const response = await fetch('https://apis.ccbp.in/covid19-faqs')
    const data = await response.json()

    this.setState({
      faqsList: data.faq,
      isLoading: false,
    })
  }

  renderFaqs = () => {
    const {faqsList} = this.state

    return (
      <ul testid="faqsUnorderedList" className="faqs-list">
        {faqsList.map(each => (
          <li key={each.qno} className="faq-item">
            <h1 className="question">{each.question}</h1>
            <p className="answer">{each.answer}</p>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <>
        <div className="about-container">
          <h1 className="about-heading">About</h1>

          {isLoading ? (
            <div testid="aboutRouteLoader" className="loader-container">
              <Loader type="TailSpin" color="#ffffff" height={50} width={50} />
            </div>
          ) : (
            this.renderFaqs()
          )}
        </div>

        <Footer />
      </>
    )
  }
}

export default AboutRoute
