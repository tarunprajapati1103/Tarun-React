import React, { useState } from 'react';

export default function About() {
  const [myStyle, setMyStyle] = useState({
    color: 'black',
    backgroundColor: 'white'
  });

  const [btnText, setBtnText] = useState('Enable Dark Mode');

  const toggleStyle = () => {
    if (myStyle.color === 'black') {
      setMyStyle({
        color: 'white',
        backgroundColor: '#212529'
      });
      setBtnText('Enable Light Mode');
    } else {
      setMyStyle({
        color: 'black',
        backgroundColor: 'white'
      });
      setBtnText('Enable Dark Mode');
    }
  };

  return (
    <div className="container my-5" style={myStyle}>
      <h2>About Us</h2>

      <div className="accordion" id="accordionExample">
        {['One', 'Two', 'Three'].map((item, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${item}`}
              >
                Accordion Item #{index + 1}
              </button>
            </h2>

            <div
              id={`collapse${item}`}
              className="accordion-collapse collapse"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                <strong>This is accordion item {index + 1}.</strong>  
                You can put any content here. It supports dark/light mode styling.
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="container my-3">
        <button className="btn btn-primary" onClick={toggleStyle}>
          {btnText}
        </button>
      </div>
    </div>
  );
}
