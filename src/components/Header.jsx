import React, { useState } from 'react'

const HeaderNev=[
  {
    title:"intro",
    url:"#intro",
  },
  {
    title:"skill",
    url:"#skill",
  },
  {
    title:"site",
    url:"#site",
  },
  {
    title:"port",
    url:"#port",
  },
  {
    title:"contact",
    url:"#contact",
  },
]

const Header = () => {

  const [show, setShow] = useState(false);

  const toggleMenu =()=>{
    setShow((pShow) => !pShow);
  }




  return (
     <header id='header' role='banner'>
      <div className="header_inner">
        <div className="header_logo">
          <a href="/">
            PORTFOLIO <em>react</em>
          </a>
        </div>
        <nav className={`header_nav ${show ? "show":""}`} role='navigation' aria-label='메인800이상'>
          <ul>
          {HeaderNev.map((nav,key)=>(
            
            
            <li key={key}><a href={nav.url}>{nav.title}</a></li>

          ))}
          </ul>
        </nav>
        <nav
        className='header_mobnav'
        id='header_Toggle'
        aria-expanded={show ? "true": "false"}
        role='button'
        tabIndex="0"
        onClick={toggleMenu}
        >
          <span></span>
        </nav>
      </div>
    </header>
  )
  
}

export default Header