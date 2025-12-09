import './App.css';
import { useState } from "react";

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState('');
  const [message, setMessage] = useState('');

  const calculation = (e) => {
    e.preventDefault();

    const w = parseFloat(weight);
    const h = parseFloat(height) * 0.3048;

    if (!w || !h || w <= 0 || h <= 0) {
      alert("Please enter valid data");
      return;
    }

    const bmi = w / (h * h);
    setBmi(bmi.toFixed(1));

    if (bmi < 18.5) setMessage("You are underweight");
    else if (bmi < 25) setMessage("You are healthy weight");
    else if (bmi < 30) setMessage("You are overweight");
    else setMessage("You are obese");
  };

  const reload = () => {
    window.location.reload();
  };

  return (
    <div className="App">
      <div className='container'>
        <h2>BMI Calculator</h2>
        <form onSubmit={calculation}>
          <div>
            <label>Weight (kg)</label>
            <input
              type="text"
              placeholder='Enter your weight'
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div>
            <label>Height (ft)</label>
            <input
              type="text"
              placeholder='Enter your height in feet (e.g., 5.75)'
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div>
            <button className='btn' type='submit'>Submit</button>
            <button className='btn btn-outline' type='button' onClick={reload}>Reload</button>
          </div>
        </form>

        <div className='center'>
          {bmi && <h1>Your BMI is: {bmi}</h1>}
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
