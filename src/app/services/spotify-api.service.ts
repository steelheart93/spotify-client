import { Injectable } from '@angular/core';
import SpotifyWebApi from 'spotify-web-api-js';

@Injectable({
  providedIn: 'root'
})
export class SpotifyApiService {

  spotifyWebApi = new SpotifyWebApi();

  constructor() { }

  searchTracks(query: string, limit: number) {
    return this.spotifyWebApi.searchTracks("Rain", { limit: limit });
  }
}
