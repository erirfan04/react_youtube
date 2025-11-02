import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './componentes/welcome.jsx'
import Welcome1 from './componentes/welcome1.jsx'
import Greet from './componentes/welcome2.jsx'
import Message from './componentes/eventhandling.jsx'
import NameList from './componentes/nameList.jsx'
import ParentComponent from './componentes/ParentComponent.jsx'

function App() {
  

  return (
    <>
    {/*  
    
     <Welcome />
      <Welcome1 role="React Developer" />
      <Greet name="Allen" />
      <Greet name="Black">
        <h2>This is children props</h2>
        </Greet>
        <Message />
      <NameList />
      <ParentComponent />
        */}

        <ParentComponent />
      
    </>
  )
}

export default App
