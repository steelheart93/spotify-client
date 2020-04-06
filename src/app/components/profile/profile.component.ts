import { Component, OnInit, HostBinding } from '@angular/core';
import SpotifyWebApi from 'spotify-web-api-js';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  @HostBinding("class") classes = "row";

  spotifyWebApi = new SpotifyWebApi();

  me: any = {
    display_name: "",
    email: "",
    country: ""
  };

  image: string = "";

  constructor() {
    const params: any = this.getHashParams();
    console.log(params);

    if (params.access_token) {
      this.spotifyWebApi.setAccessToken(params.access_token);
      this.getMe();
    } else {
      console.log("Token doesn't exist.");
    }
  }

  ngOnInit(): void {
  }

  getMe() {
    this.spotifyWebApi.getMe().then(
      res => {
        console.log(res);
        this.me = res;
        return res.images[0].url;
      },
      error => console.log(error)
    ).then(img => {
      this.image = img + "";
    });
  }

  /**
   * Obtains parameters from the hash of the URL
   * @return Object
   */
  getHashParams() {
    var hashParams = {};
    var e, r = /([^&;=]+)=?([^&;]*)/g,
      q = window.location.hash.substring(1);
    while (e = r.exec(q)) {
      hashParams[e[1]] = decodeURIComponent(e[2]);
    }
    return hashParams;
  }
}
