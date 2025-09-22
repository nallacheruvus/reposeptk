import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import MyClass from './MyClass'
import PortalApp from './PortalApp'
import SusApp from './SusApp'
import Axapp from './Axapp'
import AxAppaa from './AxAppaa'
import themeContext from './mycontext'
import theme from './mytheme'
import Comppage from './pgcomp'
import ContextMain from './ContextMain'
import NComp from './NComp'



function App() {
  return (
    <>
      {/* <MyClass /> */}
      {/* <PortalApp /> */}
      {/* <SusApp /> */}
      {/* <Axapp /> */}
      {/* <AxAppaa /> */}
      <themeContext.Provider value={theme.light}>
        {/* <Comppage /> */}
         <NComp />
      </themeContext.Provider>
      {/* <ContextMain /> */}
      {/* <AA /> */}
     
    </>
  )
}

export default App
