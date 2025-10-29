import { CustomPreviousSearches } from "./gifs/components/CustomPreviousSearches";
import { CustomSearch } from "./shared/components/CustomSearch";
import { CustomHeader } from "./shared/components/CustomHeader";
import { GitList } from './gifs/components/GitList';
// import { useState } from "react";
// import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query-actions";
// import type { Gif } from './gifs/interfaces/gif.interfaces';
import { useGifs } from "./gifs/hooks/useGit";

export const GifsApp = () =>{

   const {handleSerach,previousTerms,handleTermClicked,data} = useGifs();

    return(
        <>
        {/* Header */}
       <CustomHeader 
        title="Buscador de Gifs" 
        description="Descubre y comparte el gid perfecto"/>
        {/* Search */}
        <CustomSearch title="Buscar" placeholder="Buscar gifts" onQuery={handleSerach}/>
        {/* Búsquedas previas */}
        <CustomPreviousSearches searaches={previousTerms} onLabelClicked={handleTermClicked}/>
            {/* Gifs */}
        <GitList gifs={data}/>
  
        </>
    );
}