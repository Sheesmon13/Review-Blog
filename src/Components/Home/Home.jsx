import React from 'react'
import Review from '../Review/Review'

const Home = () => {
  return (
<main>
    <section className='container'>
        <div className="title">
            <h3>Review Blog App</h3>
            <div className="underline"></div>
            <Review />
        </div>
    </section>
</main>
  )
}

export default Home
