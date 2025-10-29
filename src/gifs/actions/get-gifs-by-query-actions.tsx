import type { GiphyResponse } from '../interfaces/ghipy.response';
import type { Gif } from '../interfaces/gif.interfaces';
import { giphyApi } from '../api/giphy.api';

export const getGifsByQuery = async (query: string): Promise<Gif[]> =>{
    console.log("ENV =>", import.meta.env);
    const response = await giphyApi<GiphyResponse>(`/search`,{
        params: {
            q:query,
            limit: 10,
        }
    });
    
    return response.data.data.map((gif) => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height)
    }))

//   fetch(`https://api.giphy.com/v1/gifs/search?api_key=Fn3iNZloxzy4XxESOhHHfLa2Os6dWrOE&q=saitama&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips`)    
}