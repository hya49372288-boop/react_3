import React from 'react'

import img_m from "../assets/img/img.png"
const introText ={
  title:"port developer",
  dsc:["dfksjlsdjlskdjlskdj","dfksjlsdjlskdjlskdjfg","dfksj"]
}

const Intro = () => {
  return (
    <section id='intro'>
      <div className="intro_inner">
        <div className="inner_title">
          {introText.title}
        </div>
        <div className="inner_lines">
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
        </div>
        <div className="inner_text">
          <div className="text">
            <div>{introText.dsc[0]}</div>
            <div>{introText.dsc[1]}</div>
            <div>{introText.dsc[2]}</div>
          </div>
          <div className="img">
            <img src={img_m} alt="메인이미지" />
          </div>
        </div>
        <div className="inner_line bottom">
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
        </div>
      </div>
    </section>
  )
}

export default Intro