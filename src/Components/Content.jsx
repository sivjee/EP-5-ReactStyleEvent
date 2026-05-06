import React from 'react'
import styled from 'styled-components'

    let Button = styled.button 
    `background-color : blue;
     color : white;
     width : 100px;
     height : 50px;
    `

    let NewButton = styled(Button)
    `background-color : green;
    `


const Content = () => {  
    let contentStyle = {
        backgroundColor : "red",
        color : "white"
    }

    function print(e){
        console.log(e.target.innerText)        
    } 
     function print1(e, name){
        console.log(e.target.innerText)
        console.log(name)
    }

  return (
    <main>
      <h1 style = {contentStyle}>Main Content</h1>
      <Button onClick = {print}>Click Me</Button>             
      <NewButton onClick = { (e) => { print1( e, "Click New Button")}}>New</NewButton>
    </main>
  )
}

export default Content
