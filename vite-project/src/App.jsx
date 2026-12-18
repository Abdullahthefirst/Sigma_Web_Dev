import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'



// function App() {
//   return (
//     <><div className="min-h-screen flex items-center justify-center bg-gray-200">
//       <h1 className="text-5xl font-bold text-blue-600">
//         Hello Tailwind
//       </h1>
//     </div>
//     </>

//   );
// }
// /************** Example **************/

function App() {
  const fruits = ["apple", "mango", "banana"];
  return (
    <>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </>
  );
}






export default App;
