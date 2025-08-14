import React from 'react'

export default function Welcome({onGetpost}) {
  return (
    <div className='emptymsg'>
      <h1 >No Posts Yet</h1>
      {/*<button type="button" className="btn btn-primary" onClick={onGetpost}>Fetch posts</button>*/}
    </div>
  )
}
