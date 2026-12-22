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
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Users from './pages/Users.jsx'
import Settings from './pages/Settings.jsx'
import UserDetail from './pages/UserDetail.jsx'
import Products from './pages/Products.jsx'
import NotFound from './pages/NotFound.jsx'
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
      <Navbar />

      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="users" element={<Users />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}






export default App;
