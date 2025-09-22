import React from 'react'
import HomeScreens from './home-screens'
import AuthScreens from './auth-screens';

const MainNavigation =  () => {

  console.log('Main Navigation');

  let token = localStorage.getItem('token')

  return (
    <>

      {
        token === null ? <AuthScreens /> : <HomeScreens />
      }
    
    </>
  )
}

export default MainNavigation;