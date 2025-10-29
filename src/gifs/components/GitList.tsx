import type { FC } from 'react';
import type { Gif } from '../interfaces/gif.interfaces';


interface Props{

  gifs : Gif[];
    
}

export const GitList: FC<Props> = ({gifs}) =>{
    return(
        <>

         <div className="gifs-container">
                {
                    gifs.map((item) => (
                        <div key={item.id} className="gif-card">
                            <img src={item.url} alt={item.title} />
                            <h3>{item.title}</h3>
                            <p>
                                {item.width} x {item.height} (1.5mb)
                            </p>
                        </div>
                    ))
                }

            </div>
            
        
        </>
    )    
}