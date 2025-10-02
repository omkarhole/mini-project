
import { type ApiResponse } from '../types/artwork.types';


//it will display only specific fields for each artwork
const fetchDataFromApi = async (page: number, limit: number = 12): Promise<ApiResponse> => {
  const fields = 'id,title,place_of_origin,artist_display,inscriptions,date_start,date_end';
  
  const response = await fetch(`https://api.artic.edu/api/v1/artworks?page=${page}&limit=${limit}&fields=${fields}`);
  const data = await response.json();
  return data;
}


export { fetchDataFromApi as FetchDataFromApi };