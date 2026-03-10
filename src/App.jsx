
import { useState } from 'react'
import Input from './component/input';  

const App = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState('');

  function bmiCalculator(weight, height) {
    // convert height from centimeters to meters for BMI calculation
    // Calculate BMI using the formula: weight / (height * height)
      let bmi = weight / (height * height);

      // Round the BMI to two decimal places for better readability
      let roundedBmi = bmi.toFixed(2);

      // let interpretation = `Your BMI is ${roundedBmi}, so you `;
      let status = 'You '

      // Determine the BMI category
      if (bmi < 18.5) {
         
          status += `are underweight`;
      } else if (bmi < 25) { // No need to check the lower bound >= 18.5 due to the 'else if' structure
        
          status += `have a normal weight`;
      } else if (bmi < 30) {
          // interpretation += `are overweight`;
          status += `are overweight`;
      } else {
          status += `are obese`;
      } // return interpretation;
      setStatus(status);
      return roundedBmi;
  }
  

    
  const calculateBMI = (e) => {
    e.preventDefault();
    // covert height from meters to centimeters
    const heightInCentimeters = height / 100;
    setBmi(bmiCalculator(weight, heightInCentimeters));
  }

  
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-gray-100 p-8 rounded shadow-md w-full max-w-md">
        <h1 className='font-bold text-center text-lg text-blue-400'>BMI Calculator</h1>
        <form>
          <div>
            <label className='block text-gray-700 mb-2 text-center' htmlFor="weight">Weight (kg):</label>
            {/* <Input weight={weight} setWeight={setWeight} /> */}
            <Input
            type="number" 
            id="weight" 
            name="weight"
            placeholder='Enter your weight'
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
             />
          </div>
          <div>
            <label className='block text-gray-700 mb-2 text-center' htmlFor="height">Height (cm):</label>
            <Input
            type="number" 
            id="height" 
            name="height"
            placeholder='Enter your height'
            value={height}
            onChange={(e) => setHeight(e.target.value)}
             />
          </div>
          <div className='flex items-center justify-center'>
            {/* <Button calculateBMI={calculateBMI} weight={weight} height={height} setBmi={setBmi} setStatus={setStatus} /> */}
          <button
          className='flex bg-blue-500 text-white rounded p-3 self-center justify-center'
            onClick={calculateBMI} 
          type="submit">Calculate BMI</button>

          </div>
          <div className='mt-4 flex flex-col items-center justify-center'>
            <p className='text-lg font-semibold text-black'>Your BMI: {bmi}</p>
            <p className='text-lg font-semibold text-black'>Status: {status}</p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default App
