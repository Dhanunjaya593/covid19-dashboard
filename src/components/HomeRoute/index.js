import {Component} from 'react'
import {Link} from 'react-router-dom'
import {FcGenericSortingAsc, FcGenericSortingDesc} from 'react-icons/fc'
import {BiChevronRightSquare} from 'react-icons/bi'
import {BsSearch} from 'react-icons/bs'
import Footer from '../Footer'

import './index.css'

class HomeRoute extends Component {
  state = {isLoader: true, stateWiseData: [], searchInput: ''}

  componentDidMount() {
    this.getCovidDetails()
  }

  getCovidDetails = async () => {
    const response = await fetch('https://apis.ccbp.in/covid19-state-wise-data')
    const data = await response.json()

    this.formateData(data)
  }

  formateData = data => {
    const {statesList = []} = this.props
    const formatedStates = statesList.map(each => {
      const stateData = data[each.state_code]?.total || {}

      const confirmed = stateData.confirmed || 0
      const recovered = stateData.recovered || 0
      const deceased = stateData.deceased || 0
      const active = confirmed - (recovered + deceased)

      return {
        stateCode: each.state_code,
        stateName: each.state_name,
        confirmed,
        recovered,
        deceased,
        active,
      }
    })
    this.setState({stateWiseData: formatedStates, isLoader: false})
  }

  sortAssending = () => {
    this.setState(prevState => ({
      stateWiseData: [...prevState.stateWiseData].sort((a, b) =>
        a.stateName.localeCompare(b.stateName),
      ),
    }))
  }

  sortDescending = () => {
    this.setState(prevState => ({
      stateWiseData: [...prevState.stateWiseData].sort((a, b) =>
        b.stateName.localeCompare(a.stateName),
      ),
    }))
  }

  onChnageSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {isLoader, stateWiseData, searchInput} = this.state

    if (isLoader) {
      return <div testid="homeRouteLoader">Loading..</div>
    }

    const countryConfirmed = stateWiseData.reduce(
      (sum, each) => sum + each.confirmed,
      0,
    )

    const countryRecovered = stateWiseData.reduce(
      (sum, each) => sum + each.recovered,
      0,
    )

    const countryDeceased = stateWiseData.reduce(
      (sum, each) => sum + each.deceased,
      0,
    )

    const countryActive = stateWiseData.reduce(
      (sum, each) => sum + each.active,
      0,
    )

    const filterData = stateWiseData.filter(each =>
      each.stateName.toLowerCase().includes(searchInput.toLocaleLowerCase()),
    )
    return (
      <>
        <div className="container">
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <div className="input-container">
              {searchInput !== '' && (
                <ul
                  testid="searchResultsUnorderedList"
                  className="search-results"
                >
                  {filterData.map(each => (
                    <Link to={`/state/${each.stateCode}`} key={each.stateCode}>
                      <li className="search-item">
                        <p>{each.stateName}</p>
                        <BiChevronRightSquare />
                      </li>
                    </Link>
                  ))}
                </ul>
              )}
              <div className="search-wrapper">
                <BsSearch className="search-icon" />
                <input
                  className="input-bar"
                  type="text"
                  placeholder="Enter the State"
                  onChange={this.onChnageSearch}
                  value={searchInput}
                />
              </div>
            </div>
          </div>
          <div className="country-card-container">
            <div testid="countryWideConfirmedCases" className="card confirmed ">
              <p style={{color: 'red'}}>Confirmed</p>
              <p style={{color: '#ffff'}}>{countryConfirmed}</p>
              <img
                src="https://assets.ccbp.in/frontend/react-js/covid19/confirmed.png"
                alt="country wide confirmed cases pic"
              />
            </div>
            <div testid="countryWideActiveCases" className="card active">
              <p style={{color: 'red'}}>Active</p>
              <p style={{color: '#ffff'}}>{countryActive}</p>
              <img
                src="https://assets.ccbp.in/frontend/react-js/covid19/active.png"
                alt="country wide active cases pic"
              />
            </div>
            <div testid="countryWideRecoveredCases" className="card recovered">
              <p style={{color: 'red'}}>Recovered</p>
              <p style={{color: '#ffff'}}>{countryRecovered}</p>
              <img
                src="https://assets.ccbp.in/frontend/react-js/covid19/recovered.png"
                alt="country wide recovered cases pic"
              />
            </div>
            <div testid="countryWideDeceasedCases" className="card deceased">
              <p style={{color: 'red'}}>Deceased</p>
              <p style={{color: '#ffff'}}>{countryDeceased}</p>
              <img
                src="https://assets.ccbp.in/frontend/react-js/covid19/deceased.png"
                alt="country wide deceased cases pic"
              />
            </div>
          </div>
          <div testid="stateWiseCovidDataTable" className="table-container">
            <div className="table-header">
              <div className="state-header">
                <p>State/UT</p>
                <button
                  type="button"
                  testid="ascendingSort"
                  onClick={this.sortAssending}
                  className="state-header "
                >
                  <FcGenericSortingAsc />
                </button>
                <button
                  type="button"
                  testid="descendingSort"
                  onClick={this.sortDescending}
                >
                  <FcGenericSortingDesc />
                </button>
              </div>
              <p>Confirmed</p>
              <p>Active</p>
              <p>Recovered</p>
              <p>Deceased</p>
            </div>
            <ul className="table-body">
              {stateWiseData.map(each => (
                <li key={each.stateCode} className="table-row">
                  <p>{each.stateName}</p>
                  <p className="confirm">{each.confirmed}</p>
                  <p className="active">{each.active}</p>
                  <p className="recovered">{each.recovered}</p>
                  <p className="deceased">{each.deceased}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Footer />
      </>
    )
  }
}

export default HomeRoute
