import { Fragment } from "react/jsx-runtime";
import React , {useState}   from "react";
import style from "./App.module.css"
import Card from "../Card/Card";


const App = () => {


const [cardtoogle , setcardtoggle] = useState(false)

const [ state , setstate] = useState([
    {
      name: "Ali",
      phone: "01013711974",
    },
    {
      name: "Ahmed",
      phone: "01099999999",
    },
    {
      name: "Omar",
      phone: "01088888888",
    },
  ])


        const boys = [
    {
      name: "Ali",
      phone: "01013711974",
    },
    {
      name: "Ahmed",
      phone: "01099999999",
    },
    {
      name: "Omar",
      phone: "01088888888",
    },
  ];
  







                        // event  - index 
  const deletehandler = (e , clickindex) => {
    setstate((prevstate)=> {
      return prevstate.filter((el , indx)=> indx !== clickindex)
    })
   
  }
    return (
        
      
        <div className= {style.container}>
              <h1>boys</h1>
              <button style={{marginBottom : "10px" }}>{cardtoogle ? "hidename" : "shownames"}</button>
              <div className={cardtoogle ? "show" : "hide"}>
                   <Card NameList= {state}  deletefun={deletehandler}/>
              </div>
           
        
        </div>
        
    )

            
    
    
    
   
};


export default App;