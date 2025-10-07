import React from 'react'

function Conformation({closemodel}) {
  return (
    <div className="hi">
        <div className='tittle'>
             <button onClick={()=>closemodel(false)}>x</button>
             <h2>what do you want?</h2>
             <p>Could you clarify what you mean by "some matter"? Are you looking for:

                Content or material on a specific topic?

                  A scientific explanation (like states of matter)?

                    A general phrase or placeholder?

                       Let me know how I can help!</p>
        </div>
        <button onClick={()=>closemodel(false)} className="can">cancel</button>
        <button className='cont'>continue</button>

    </div>
  );
};

export default Conformation;