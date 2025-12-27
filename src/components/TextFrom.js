import React, { useState } from 'react';

export default function TextFrom(props) {
  const [text, setText] = useState('');

  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase", "success");
  };

  const handleLowClick = () => {
    setText(text.toLowerCase());
    props.showAlert("Converted to Lowercase", "success");
  };

  const handleClearClick = () => {
    setText('');
    props.showAlert("Text Cleared", "success");
  };

  const handleReverseClick = () => {
    setText(text.split('').reverse().join(''));
    props.showAlert("Text Reversed", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleCopy = () => {
    console.log("I am copy");
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    document.getSelection().removeAllRanges();
    props.showAlert("Copied to Clipboard!", "success");
  };

  const handleExtraSpaces = () => {
    setText(text.split(/\s+/).join(" "));
    props.showAlert("Extra Spaces Removed", "success");
  };

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <>
      <div
        className="container"
        style={{
          backgroundColor: props.mode === 'dark' ? '#212529' : 'white',
          color: props.mode === 'dark' ? 'white' : 'black'
        }}
      >
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            id="mybox"
            rows="6"
            style={{
              backgroundColor: props.mode === 'dark' ? '#495057' : 'white',
              color: props.mode === 'dark' ? 'white' : 'black'
            }}
          ></textarea>
        </div>

        <button className="btn btn-primary mx-2 my-1" onClick={handleUpClick}>Uppercase</button>
        <button className="btn btn-primary mx-2 my-1" onClick={handleLowClick}>Lowercase</button>
        <button className="btn btn-primary mx-2 my-1" onClick={handleReverseClick}>Reverse</button>
        <button className="btn btn-primary mx-2 my-1" onClick={handleClearClick}>Clear</button>
        <button className="btn btn-primary mx-2 my-1" onClick={handleCopy}>Copy</button>
        <button className="btn btn-primary mx-2 my-1" onClick={handleExtraSpaces}>Remove Spaces</button>
      </div>

      <div
        className="container my-4"
        style={{
          backgroundColor: props.mode === 'dark' ? '#212529' : 'white',
          color: props.mode === 'dark' ? 'white' : 'black'
        }}
      >
        <h1>Text Summary</h1>
        <p>{text.split("").filter((element) => { return element.length != 0 }).length}words and {text.length} characters</p>
        <p>{(0.008 * wordCount).toFixed(2)} Minutes read</p>

        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter text to preview here..."}</p>
      </div>
    </>
  );
}
