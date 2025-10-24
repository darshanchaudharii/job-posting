import { Bookmark } from 'lucide-react'
import { BookmarkCheck } from 'lucide-react';
import React, { useState } from 'react'

const Card = (props) => {
    const[saved, setSaved] = useState(false);
  return (
   <div className='card'>
    <div className='top'>
    <img src={props.brandLogo} alt="company logo" />
    <button onClick={() =>setSaved(!saved)}
        className={`save-btn ${saved ? 'active' : ''}`}> {saved ? 'Saved' : 'Save'}{' '}
          {saved ? (
            <BookmarkCheck size={14} className="bookmark-icon" />
          ) : (
            <Bookmark size={14} className="bookmark-icon" />
          )}</button>
    </div>
    <div className='middle'>
        <h3>{props.company} <span id='date-posted'>{props.datePosted}</span> </h3> 
        <h1>{props.post}</h1>
        <div className="tag">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
        </div>
    </div>
    <div className='bottom'>
        <div className="pay">
       <h3>{props.pay}</h3>
       <p>{props.location}</p>
       </div>
       <button>Apply now</button>
    </div>
   </div>
  )
}

export default Card