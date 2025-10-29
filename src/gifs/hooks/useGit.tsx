import { useRef, useState } from "react";
import type { Gif } from "../interfaces/gif.interfaces";
import { getGifsByQuery } from "../actions/get-gifs-by-query-actions";

//const gifsCache: Record<string, Gif[]> = {}

export const useGifs = () =>{

      const [data,setData] = useState<Gif[]>([]);
      const [previousTerms, setPreviousTerms] = useState<string[]>([]);


       const gifsCache = useRef<Record<string,Gif[]>>({});
    
        const handleTermClicked = async (term: string) =>{
            if(gifsCache.current[term]){
                setData(gifsCache.current[term])
                return;
            }
            const gifs = await getGifsByQuery(term)
            setData(gifs)
            console.log(term);  
    
        };
    
        const handleSerach = async(query: string = '') =>{    
            query = query.trim().toLocaleLowerCase();
            if(query.length === 0)return;
            if(previousTerms.includes(query))return;
            setPreviousTerms([query,...previousTerms].splice(0,7));   
            console.log({query});
    
          const response =   await getGifsByQuery(query);
          setData(response);

          gifsCache.current[query] = response;
          console.log('datos: ',data);
    
        }
    

    return {
        //Properties
        data,
        //Methods
        handleSerach,
        previousTerms,
        handleTermClicked,
    }
}