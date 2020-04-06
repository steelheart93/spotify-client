import { Component, OnInit, HostBinding } from '@angular/core';
import { SpotifyApiService } from '../../services/spotify-api.service';

@Component({
  selector: 'app-songs',
  templateUrl: './songs.component.html',
  styleUrls: ['./songs.component.css']
})
export class SongsComponent implements OnInit {

  songs = [];
  audioUrl = "";

  @HostBinding("class") classes = "row";

  constructor(private spotifyApiService: SpotifyApiService) { }

  ngOnInit(): void {
    this.spotifyApiService.searchTracks("Rain", 9).then(
      res => {
        this.songs = res.tracks.items;
        console.log(this.songs);
      },
      error => console.log(error)
    );
  }

}
