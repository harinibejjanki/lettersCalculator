// Write your code here.
import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {inputText: ''}

  onChangeInput = event => {
    this.setState({inputText: event.target.value})
  }

  render() {
    const {inputText} = this.state
    const lettersCount = inputText.length

    return (
      <div className="app-container">
        <div className="calculator-container">
          <div className="text-section">
            <h1 className="heading">
              Calculate the <br /> Letters you enter
            </h1>
            <label htmlFor="phraseInput" className="label">
              Enter the phrase
            </label>
            <input
              id="phraseInput"
              type="text"
              placeholder="Enter the phrase"
              className="input"
              onChange={this.onChangeInput}
              value={inputText}
            />
            <p className="letters-count">No.of letters: {lettersCount}</p>
          </div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
            alt="letters calculator"
            className="calculator-img"
          />
        </div>
      </div>
    )
  }
}

export default LettersCalculator
