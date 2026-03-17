import React from 'react'
import Leftcontent from './Leftcontent.jsx'
import RightContent from './RightContent.jsx'

const Page1Content = (props) => {
  return (
    <div className='py-1 flex gap-10 items-center h-[90-vh] px-18'>
       <Leftcontent />
       <RightContent users={props.users}/>
    </div>
  )
}


export default Page1Content