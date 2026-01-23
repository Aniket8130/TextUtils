import React, {useState} from 'react'



export default function TextForm(props) {
const handleUpClick = () =>{
    console.log("upper case was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
}

const handleLoClick = () =>{
    let newText = text.toLowerCase();
    setText(newText);
}

const handlerOnChange = (event) =>{
    setText(event.target.value)
}

const [text , setText] = useState("Enter text here2:");
  return (
    <>
    <div className='container'>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" id="myBox" onChange={handlerOnChange} rows="8" value={text}></textarea>
        </div>
        <button className="btn btn-primary" onClick={handleUpClick}>Convert it to UpperCase</button>
        <button className="btn btn-primary mx-3" onClick={handleLoClick}>Convert it to LowerCase</button>
    </div>
    <div className="container my-4">
        <h2>Your text summary</h2>
        <p>it has {text.split(" ").length} numbers and {text.length} characters.</p>
        <p> {0.008 * text.split(" ").length} minutes to read</p>
        <h2> Preview</h2>
        <p>{text}</p>
    </div>
    </>
  )
}
