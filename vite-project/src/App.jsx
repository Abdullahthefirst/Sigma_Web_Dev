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
  const name = "Ali";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Hello {name}
        </h1>
        <p className="text-gray-600 mb-6">
          Welcome to React
        </p>
        <button className="bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition duration-200 cursor-pointer">
          Start Learning
        </button>
      </div>
    </div>
  );
}






export default App;
