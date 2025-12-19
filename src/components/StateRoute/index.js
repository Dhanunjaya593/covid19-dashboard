import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'
import './index.css'

const statesMap = {
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CT: 'Chhattisgarh',
  GA: 'Goa',
  GJ: 'Gujarat',
  HR: 'Haryana',
  HP: 'Himachal Pradesh',
  JK: 'Jammu and Kashmir',
  JH: 'Jharkhand',
  KA: 'Karnataka',
  KL: 'Kerala',
  MP: 'Madhya Pradesh',
  MH: 'Maharashtra',
  MN: 'Manipur',
  ML: 'Meghalaya',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OR: 'Odisha',
  PB: 'Punjab',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TG: 'Telangana',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UT: 'Uttarakhand',
  WB: 'West Bengal',
}

class StateRoute extends Component {
  state = {
    isStateLoading: true,
    isTimelineLoading: true,
    activeTab: 'confirmed',
    stateData: {},
    districtsList: [],
    timelineData: [],
    lastUpdatedDate: '',
  }

  componentDidMount() {
    this.getStateDetails()
    this.getTimelineDetails()
  }

  getStateDetails = async () => {
    const {match} = this.props
    const {stateCode} = match.params
    const response = await fetch('https://apis.ccbp.in/covid19-state-wise-data')
    const data = await response.json()
    const stateObj = data[stateCode]

    const total = stateObj.total || {}
    const districts = stateObj.districts || {}

    const districtsList = Object.keys(districts).map(name => ({
      name,
      confirmed: districts[name].total?.confirmed || 0,
      recovered: districts[name].total?.recovered || 0,
      deceased: districts[name].total?.deceased || 0,
      active:
        (districts[name].total?.confirmed || 0) -
        ((districts[name].total?.recovered || 0) +
          (districts[name].total?.deceased || 0)),
    }))

    this.setState({
      stateData: {
        name: statesMap[stateCode],
        confirmed: total.confirmed || 0,
        recovered: total.recovered || 0,
        deceased: total.deceased || 0,
        tested: total.tested || 0,
        active:
          (total.confirmed || 0) -
          ((total.recovered || 0) + (total.deceased || 0)),
      },
      districtsList,
      isStateLoading: false,
    })
  }

  getTimelineDetails = async () => {
    const {match} = this.props
    const {stateCode} = match.params
    const response = await fetch(
      `https://apis.ccbp.in/covid19-timelines-data/${stateCode}`,
    )
    const data = await response.json()

    const dates = Object.keys(data[stateCode].dates)
    const lastDate = dates[dates.length - 1]

    const last10 = dates.slice(-10).map(date => ({
      date,
      confirmed: data[stateCode].dates[date].total?.confirmed || 0,
      active:
        (data[stateCode].dates[date].total?.confirmed || 0) -
        ((data[stateCode].dates[date].total?.recovered || 0) +
          (data[stateCode].dates[date].total?.deceased || 0)),
      recovered: data[stateCode].dates[date].total?.recovered || 0,
      deceased: data[stateCode].dates[date].total?.deceased || 0,
      tested: data[stateCode].dates[date].total?.tested || 0,
    }))

    this.setState({
      timelineData: last10,
      lastUpdatedDate: lastDate,
      isTimelineLoading: false,
    })
  }

  changeTab = tab => this.setState({activeTab: tab})

  getSortedDistricts = () => {
    const {districtsList, activeTab} = this.state
    return [...districtsList].sort((a, b) => b[activeTab] - a[activeTab])
  }

  render() {
    const {
      isStateLoading,
      isTimelineLoading,
      stateData,
      timelineData,
      lastUpdatedDate,
    } = this.state

    if (isStateLoading) {
      return (
        <div testid="stateDetailsLoader" className="loader">
          <Loader type="TailSpin" color="#fff" height={50} width={50} />
        </div>
      )
    }

    return (
      <div className="state-route-container">
        <h1>
          {stateData.name} - {stateData.confirmed}
        </h1>

        <p>Tested</p>
        <p>{stateData.tested}</p>

        <p>{lastUpdatedDate}</p>

        {/* CARDS */}
        <div className="cards-container">
          {['confirmed', 'active', 'recovered', 'deceased'].map(each => (
            <button
              key={each}
              type="button"
              testid={`stateSpecific${each[0].toUpperCase()}${each.slice(
                1,
              )}CasesContainer`}
              onClick={() => this.changeTab(each)}
            >
              <p>{each[0].toUpperCase() + each.slice(1)}</p>
              <img
                src={`https://assets.ccbp.in/frontend/react-js/covid19/${each}.png`}
                alt={`state specific ${each} cases pic`}
              />
              <p>{stateData[each]}</p>
            </button>
          ))}
        </div>

        <h1>Top Districts</h1>

        {/* NUMBERED LIST */}
        <ul testid="topDistrictsUnorderedList">
          {this.getSortedDistricts().map(each => (
            <li key={each.name}>
              <p>{each.name}</p>
              <p>{each.confirmed}</p>
            </li>
          ))}
        </ul>

        {/* CHARTS */}
        {isTimelineLoading ? (
          <div testid="timelinesDataLoader">
            <Loader type="TailSpin" color="#fff" height={50} width={50} />
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timelineData}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="confirmed" />
              </BarChart>
            </ResponsiveContainer>

            {['confirmed', 'active', 'recovered', 'deceased', 'tested'].map(
              each => (
                <ResponsiveContainer key={each} width="100%" height={200}>
                  <LineChart data={timelineData}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line dataKey={each} />
                  </LineChart>
                </ResponsiveContainer>
              ),
            )}
          </>
        )}
      </div>
    )
  }
}

export default StateRoute
