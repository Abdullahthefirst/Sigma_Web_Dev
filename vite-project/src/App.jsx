import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from "./components/Header.jsx"
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Student from './components/Students.jsx'
import Card from './components/Card.jsx'
import Parent from './components/Parent.jsx'
import Counter from './components/Counter.jsx'
import CounterDisplay from './components/CounterDisplay.jsx'
import ObjectState from './components/ObjectState.jsx'
import NestedObjectState from './components/NestedObjectState.jsx'
import Form from './components/Form.jsx'
import DataFetcher from './components/DataFetcher.jsx'
import TitleCounter from './components/TitleCounter.jsx'
import UsersList from './components/UsersList.jsx'
import ResizeExample from './components/ResizeExample.jsx'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import AxiosUsers from './components/AxiosUsers.jsx'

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
  const [count, setCount] = useState(0);
  const fruits = ["apple", "mango", "banana"];
  // return (
  //   <div className="min-h-screen flex flex-col bg-gray-100">
  //     <Header />
  //     <Navbar />
  //     <main className="flex-1 p-6">
  //       <ul className="list-disc list-inside space-y-2 text-lg text-gray-800">
  //         {fruits.map((fruit, index) => (
  //           <li key={index} className="capitalize">{fruit}</li>
  //         ))}
  //       </ul>
  //     </main>
  //     <Footer />
  //   </div>
  // );

  // return <Student stupid="Ali" />;
  // return <Card>
  //   <h2 className='card'>Hello from main file</h2>
  // </Card>;

  // return <Parent name='Abdullah' />;
  // return <Counter />;
  // return (
  //   <div className="p-6 space-y-4">
  //     <ObjectState />
  //     <NestedObjectState />
  //   </div>
  // );
  // return (
  //   <div className="p-6 space-y-4">
  //     <CounterDisplay count={count} />
  //     <Counter count={count} setCount={setCount} />
  //   </div>
  // );
  // return <Form />;
  // return <DataFetcher />;
  // return (
  //   <div className="p-6 space-y-4 max-w-md mx-auto">
  //     <TitleCounter />
  //     <UsersList />
  //   </div>
  // );
  // return <ResizeExample />;
  // return <AxiosUsers />;
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
      </nav>

      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
}






export default App;
