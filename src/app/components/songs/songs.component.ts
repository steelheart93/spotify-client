import { Component, OnInit, HostBinding } from '@angular/core';
import { Router } from '@angular/router';

import { SpotifyApiService } from '../../services/spotify-api.service';

@Component({
  selector: 'app-songs',
  templateUrl: './songs.component.html',
  styleUrls: ['./songs.component.css']
})
export class SongsComponent implements OnInit {

  songs = [];
  audioUrl = "";
  audioName = "Song doesn't SELECTED";
  query = "";

  @HostBinding("class") classes = "row";

  constructor(private spotifyApiService: SpotifyApiService, private router: Router) { }

  ngOnInit(): void {
  }

  play(source: string, name: string) {
    this.audioUrl = source;
    source == null ? this.audioName = "Song doesn't AVAILABLE" : this.audioName = name;
  }

  getQuery() {
    this.spotifyApiService.searchTracks(this.query, 9).then(
      res => {
        this.songs = res.tracks.items;
        console.log(this.songs);
      },
      error => {
        console.log(error);
        this.router.navigate(["/"]);
      }
    );
  }
}
