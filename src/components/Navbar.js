import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <a className="navbar-brand" href="/"><b>{props.title}</b></a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/about">About</a>
              {/* <Link className="nav-link" to="/about">About</Link> */}
            </li>
          </ul>
          <div className="d-flex">
            <div className="bg-primary rounded mx-2" onClick={() => { props.toggleMode('primary') }} style={{ height: '30px', width: '30px', cursor: 'pointer' }}></div>
            <div className="bg-danger rounded mx-2" onClick={() => { props.toggleMode('danger') }} style={{ height: '30px', width: '30px', cursor: 'pointer' }}></div>
            <div className="bg-success rounded mx-2" onClick={() => { props.toggleMode ('sucdess') }} style={{height: '30px', width:'30px', cursor: 'pointer'}}></div>
            < div className = "bg-warning rounded mx-2" onClick = {()=>{props.toggleMode('warning')}} style={{ height: '30px', width: '30px', cursor: 'pointer' }}></div>
          </div>
        <form className="d-flex" role="search">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
          <button className="btn btn-outline-primary" type="submit">
            Search
          </button>
        </form>

        <div className={`form-check form-switch mx-3 text-${props.mode === 'light' ? 'dark' : 'light'}`}>
          <input className="form-check-input" type="checkbox" id="switchCheckDefault" onChange={props.toggleMode} />
          <label className="form-check-label" htmlFor="switchCheckDefault">
            {props.mode === 'light' ? 'Enable Dark Mode' : 'Enable Light Mode'}
          </label>
        </div>
      </div>
    </div>
    </nav >
  );
}

Navbar.propTypes = { title: PropTypes.string, mode: PropTypes.string, toggleMode: PropTypes.func, };

Navbar.defaultProps = {
  title: 'Set the title',
};
