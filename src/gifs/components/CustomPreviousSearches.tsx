import type { FC } from "react";

interface Props {
    searaches: string[];
    onLabelClicked: (term: string) => void;
}

export const CustomPreviousSearches: FC<Props> = ({searaches, onLabelClicked}) =>{
    return(
        <>
        <div className="previous-searches">
            <h2>Búsquedas Previas</h2>
                <ul className="previous-searches-list">
                   {
                    searaches.map((term) =>(
                        <li key={term}
                        onClick={() =>onLabelClicked(term)}
                        >{term}</li>
                   ))
                   }
              </ul>
        </div>
        </>
    )
}