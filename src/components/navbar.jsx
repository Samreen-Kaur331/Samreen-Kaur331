import React from 'react'

const navbar = ({color}) => {

useEffect(() => {
 alert("color was changes")
  },
[color])

  return (
    <div>
      i am navbar of {color} color heheh
    </div>
  )
}

export default navbar
