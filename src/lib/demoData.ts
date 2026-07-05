import type {
  Playlist,
  PlaylistItem,
  SpotifyTrack,
  SpotifyUser,
  TopArtist,
} from "../types";

/**
 * ======================
 * Demo Placeholder Data
 * ======================
 * Shown ONLY to visitors who hit Spotify's "403 - not registered" error
 * (accounts not on your app's Development Mode allowlist), and ONLY after they
 * click "Preview with sample data". Registered users never see any of this it
 * does not touch the live API flow.

 */

export const DEMO_USER: SpotifyUser = {
  display_name: "Brandon Ng",
  external_urls: { spotify: "https://open.spotify.com/user/1256004511" },
  href: "https://api.spotify.com/v1/users/1256004511",
  id: "1256004511",
  type: "user",
  uri: "spotify:user:1256004511",
  account_id: "your-spotify-id",
  country: "US",
  email: "you@example.com",
  explicit_content: { filter_enabled: false, filter_locked: false },
  followers: { href: null, total: 12 },
  images: [],
  product: "premium",
};

export const DEMO_PLAYLISTS: Playlist[] = [
  {
    collaborative: false,
    description: "",
    external_urls: {
      spotify: "https://open.spotify.com/playlist/4H1KlVbvYqJat0CBS1vyV3",
    },
    href: "https://api.spotify.com/v1/playlists/4H1KlVbvYqJat0CBS1vyV3",
    id: "demo1",
    images: [
      {
        height: 640,
        url: "https://mosaic.scdn.co/640/ab67616d00001e0208a1b1e0674086d3f1995e1bab67616d00001e022160c02bc56f192df0f4986bab67616d00001e027e7e5dd9d1ab19fcded8a17fab67616d00001e02a6cb8fab778e1efc406a5909",
        width: 640,
      },
      {
        height: 300,
        url: "https://mosaic.scdn.co/300/ab67616d00001e0208a1b1e0674086d3f1995e1bab67616d00001e022160c02bc56f192df0f4986bab67616d00001e027e7e5dd9d1ab19fcded8a17fab67616d00001e02a6cb8fab778e1efc406a5909",
        width: 300,
      },
      {
        height: 60,
        url: "https://mosaic.scdn.co/60/ab67616d00001e0208a1b1e0674086d3f1995e1bab67616d00001e022160c02bc56f192df0f4986bab67616d00001e027e7e5dd9d1ab19fcded8a17fab67616d00001e02a6cb8fab778e1efc406a5909",
        width: 60,
      },
    ],
    name: "Throwback Hits",
    owner: {
      display_name: "Brandon Ng",
      external_urls: {
        spotify: "https://open.spotify.com/user/1256004511",
      },
      href: "https://api.spotify.com/v1/users/1256004511",
      id: "1256004511",
      type: "user",
      uri: "spotify:user:1256004511",
    },
    primary_color: null,
    public: true,
    snapshot_id: "AAAADqjb+XTRM8OLUPC2s2XRd7q6Nc2U",
    items: {
      href: "https://api.spotify.com/v1/playlists/4H1KlVbvYqJat0CBS1vyV3/items",
      total: 12,
    },
    type: "playlist",
    uri: "spotify:playlist:4H1KlVbvYqJat0CBS1vyV3",
  },
  {
    collaborative: false,
    description: "",
    external_urls: {
      spotify: "https://open.spotify.com/playlist/60O3qz1Yqxl695DyfqTwbn",
    },
    href: "https://api.spotify.com/v1/playlists/60O3qz1Yqxl695DyfqTwbn",
    id: "demo2",
    images: [
      {
        height: 640,
        url: "https://mosaic.scdn.co/640/ab67616d00001e020c13d3d5a503c84fcc60ae94ab67616d00001e0251c375cca4de39b4f522e566ab67616d00001e02b2b2747c89d2157b0b29fb6aab67616d00001e02e80e7dbce3996a1ae5967751",
        width: 640,
      },
      {
        height: 300,
        url: "https://mosaic.scdn.co/300/ab67616d00001e020c13d3d5a503c84fcc60ae94ab67616d00001e0251c375cca4de39b4f522e566ab67616d00001e02b2b2747c89d2157b0b29fb6aab67616d00001e02e80e7dbce3996a1ae5967751",
        width: 300,
      },
      {
        height: 60,
        url: "https://mosaic.scdn.co/60/ab67616d00001e020c13d3d5a503c84fcc60ae94ab67616d00001e0251c375cca4de39b4f522e566ab67616d00001e02b2b2747c89d2157b0b29fb6aab67616d00001e02e80e7dbce3996a1ae5967751",
        width: 60,
      },
    ],
    name: "Coding Playlist",
    owner: {
      display_name: "Brandon Ng",
      external_urls: {
        spotify: "https://open.spotify.com/user/1256004511",
      },
      href: "https://api.spotify.com/v1/users/1256004511",
      id: "1256004511",
      type: "user",
      uri: "spotify:user:1256004511",
    },
    primary_color: null,
    public: true,
    snapshot_id: "AAAAEWbXr/rCTF5lVBFqQKb/P9Cg78wh",
    items: {
      href: "https://api.spotify.com/v1/playlists/60O3qz1Yqxl695DyfqTwbn/items",
      total: 10,
    },
    type: "playlist",
    uri: "spotify:playlist:60O3qz1Yqxl695DyfqTwbn",
  },
  {
    collaborative: false,
    description: "",
    external_urls: {
      spotify: "https://open.spotify.com/playlist/3Wv08qf1NyD4RiEg5Y3vgH",
    },
    href: "https://api.spotify.com/v1/playlists/3Wv08qf1NyD4RiEg5Y3vgH",
    id: "demo3",
    images: [
      {
        height: 640,
        url: "https://mosaic.scdn.co/640/ab67616d00001e029860171ddfee17f77a570cf6ab67616d00001e02a111f7769013f1731e9c697cab67616d00001e02a47dc777d622879e33141ae2ab67616d00001e02ba5db46f4b838ef6027e6f96",
        width: 640,
      },
      {
        height: 300,
        url: "https://mosaic.scdn.co/300/ab67616d00001e029860171ddfee17f77a570cf6ab67616d00001e02a111f7769013f1731e9c697cab67616d00001e02a47dc777d622879e33141ae2ab67616d00001e02ba5db46f4b838ef6027e6f96",
        width: 300,
      },
      {
        height: 60,
        url: "https://mosaic.scdn.co/60/ab67616d00001e029860171ddfee17f77a570cf6ab67616d00001e02a111f7769013f1731e9c697cab67616d00001e02a47dc777d622879e33141ae2ab67616d00001e02ba5db46f4b838ef6027e6f96",
        width: 60,
      },
    ],
    name: "All-Time Favorites",
    owner: {
      display_name: "Brandon Ng",
      external_urls: {
        spotify: "https://open.spotify.com/user/1256004511",
      },
      href: "https://api.spotify.com/v1/users/1256004511",
      id: "1256004511",
      type: "user",
      uri: "spotify:user:1256004511",
    },
    primary_color: null,
    public: true,
    snapshot_id: "AAAAFBgzRU6hrb3xftOI4TWndJv1d2MO",
    items: {
      href: "https://api.spotify.com/v1/playlists/3Wv08qf1NyD4RiEg5Y3vgH/items",
      total: 10,
    },
    type: "playlist",
    uri: "spotify:playlist:3Wv08qf1NyD4RiEg5Y3vgH",
  },
];

/**
 * =================
 *  PLAYLIST TRACKS: GET /playlists/{id}/tracks
 *  =================
 */
export const DEMO_PLAYLIST_ITEMS: Record<string, PlaylistItem[]> = {
  demo1: [
    {
      added_at: "2026-07-05T18:36:29Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/20RMokVwJ2wjQ0s8FOdOFC",
          id: "20RMokVwJ2wjQ0s8FOdOFC",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273a6cb8fab778e1efc406a5909",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02a6cb8fab778e1efc406a5909",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851a6cb8fab778e1efc406a5909",
              width: 64,
              height: 64,
            },
          ],
          name: "No Strings Attached",
          release_date: "2000-03-21",
          release_date_precision: "day",
          uri: "spotify:album:20RMokVwJ2wjQ0s8FOdOFC",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/6Ff53KvcvAj5U7Z1vojB5o",
              },
              href: "https://api.spotify.com/v1/artists/6Ff53KvcvAj5U7Z1vojB5o",
              id: "6Ff53KvcvAj5U7Z1vojB5o",
              name: "*NSYNC",
              type: "artist",
              uri: "spotify:artist:6Ff53KvcvAj5U7Z1vojB5o",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/20RMokVwJ2wjQ0s8FOdOFC",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/6Ff53KvcvAj5U7Z1vojB5o",
            },
            href: "https://api.spotify.com/v1/artists/6Ff53KvcvAj5U7Z1vojB5o",
            id: "6Ff53KvcvAj5U7Z1vojB5o",
            name: "*NSYNC",
            type: "artist",
            uri: "spotify:artist:6Ff53KvcvAj5U7Z1vojB5o",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 200400,
        external_ids: {
          isrc: "USJI10000001",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/62bOmKYxYg7dhrC6gH9vFn",
        },
        href: "https://api.spotify.com/v1/tracks/62bOmKYxYg7dhrC6gH9vFn",
        id: "62bOmKYxYg7dhrC6gH9vFn",
        name: "Bye Bye Bye",
        uri: "spotify:track:62bOmKYxYg7dhrC6gH9vFn",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:36:47Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/5ySxm9hxBNss01WCL7GLyQ",
          id: "5ySxm9hxBNss01WCL7GLyQ",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2732160c02bc56f192df0f4986b",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e022160c02bc56f192df0f4986b",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048512160c02bc56f192df0f4986b",
              width: 64,
              height: 64,
            },
          ],
          name: "Millennium",
          release_date: "1999-05-18",
          release_date_precision: "day",
          uri: "spotify:album:5ySxm9hxBNss01WCL7GLyQ",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/5rSXSAkZ67PYJSvpUpkOr7",
              },
              href: "https://api.spotify.com/v1/artists/5rSXSAkZ67PYJSvpUpkOr7",
              id: "5rSXSAkZ67PYJSvpUpkOr7",
              name: "Backstreet Boys",
              type: "artist",
              uri: "spotify:artist:5rSXSAkZ67PYJSvpUpkOr7",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/5ySxm9hxBNss01WCL7GLyQ",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/5rSXSAkZ67PYJSvpUpkOr7",
            },
            href: "https://api.spotify.com/v1/artists/5rSXSAkZ67PYJSvpUpkOr7",
            id: "5rSXSAkZ67PYJSvpUpkOr7",
            name: "Backstreet Boys",
            type: "artist",
            uri: "spotify:artist:5rSXSAkZ67PYJSvpUpkOr7",
          },
        ],
        disc_number: 1,
        track_number: 2,
        duration_ms: 213306,
        external_ids: {
          isrc: "USJI19910614",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/47BBI51FKFwOMlIiX6m8ya",
        },
        href: "https://api.spotify.com/v1/tracks/47BBI51FKFwOMlIiX6m8ya",
        id: "47BBI51FKFwOMlIiX6m8ya",
        name: "I Want It That Way",
        uri: "spotify:track:47BBI51FKFwOMlIiX6m8ya",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:36:54Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/5dN7F9DV0Qg1XRdIgW8rke",
          id: "5dN7F9DV0Qg1XRdIgW8rke",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b27308a1b1e0674086d3f1995e1b",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e0208a1b1e0674086d3f1995e1b",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d0000485108a1b1e0674086d3f1995e1b",
              width: 64,
              height: 64,
            },
          ],
          name: "American Idiot",
          release_date: "2004-09-21",
          release_date_precision: "day",
          uri: "spotify:album:5dN7F9DV0Qg1XRdIgW8rke",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/7oPftvlwr6VrsViSDV7fJY",
              },
              href: "https://api.spotify.com/v1/artists/7oPftvlwr6VrsViSDV7fJY",
              id: "7oPftvlwr6VrsViSDV7fJY",
              name: "Green Day",
              type: "artist",
              uri: "spotify:artist:7oPftvlwr6VrsViSDV7fJY",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/5dN7F9DV0Qg1XRdIgW8rke",
          },
          total_tracks: 9,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/7oPftvlwr6VrsViSDV7fJY",
            },
            href: "https://api.spotify.com/v1/artists/7oPftvlwr6VrsViSDV7fJY",
            id: "7oPftvlwr6VrsViSDV7fJY",
            name: "Green Day",
            type: "artist",
            uri: "spotify:artist:7oPftvlwr6VrsViSDV7fJY",
          },
        ],
        disc_number: 1,
        track_number: 7,
        duration_ms: 285653,
        external_ids: {
          isrc: "USRE10400992",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/3ZffCQKLFLUvYM59XKLbVm",
        },
        href: "https://api.spotify.com/v1/tracks/3ZffCQKLFLUvYM59XKLbVm",
        id: "3ZffCQKLFLUvYM59XKLbVm",
        name: "Wake Me up When September Ends",
        uri: "spotify:track:3ZffCQKLFLUvYM59XKLbVm",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:37:04Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/0Lg1uZvI312TPqxNWShFXL",
          id: "0Lg1uZvI312TPqxNWShFXL",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2737e7e5dd9d1ab19fcded8a17f",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e027e7e5dd9d1ab19fcded8a17f",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048517e7e5dd9d1ab19fcded8a17f",
              width: 64,
              height: 64,
            },
          ],
          name: "21",
          release_date: "2011-01-24",
          release_date_precision: "day",
          uri: "spotify:album:0Lg1uZvI312TPqxNWShFXL",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/4dpARuHxo51G3z768sgnrY",
              },
              href: "https://api.spotify.com/v1/artists/4dpARuHxo51G3z768sgnrY",
              id: "4dpARuHxo51G3z768sgnrY",
              name: "Adele",
              type: "artist",
              uri: "spotify:artist:4dpARuHxo51G3z768sgnrY",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/0Lg1uZvI312TPqxNWShFXL",
          },
          total_tracks: 11,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/4dpARuHxo51G3z768sgnrY",
            },
            href: "https://api.spotify.com/v1/artists/4dpARuHxo51G3z768sgnrY",
            id: "4dpARuHxo51G3z768sgnrY",
            name: "Adele",
            type: "artist",
            uri: "spotify:artist:4dpARuHxo51G3z768sgnrY",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 228093,
        external_ids: {
          isrc: "GBBKS1000335",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/1c8gk2PeTE04A1pIDH9YMk",
        },
        href: "https://api.spotify.com/v1/tracks/1c8gk2PeTE04A1pIDH9YMk",
        id: "1c8gk2PeTE04A1pIDH9YMk",
        name: "Rolling in the Deep",
        uri: "spotify:track:1c8gk2PeTE04A1pIDH9YMk",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:37:11Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/5BvgP623rtvlc0HDcpzquz",
          id: "5BvgP623rtvlc0HDcpzquz",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273937af329667311f4b2831616",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02937af329667311f4b2831616",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851937af329667311f4b2831616",
              width: 64,
              height: 64,
            },
          ],
          name: "Teenage Dream: The Complete Confection",
          release_date: "2012-03-12",
          release_date_precision: "day",
          uri: "spotify:album:5BvgP623rtvlc0HDcpzquz",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/6jJ0s89eD6GaHleKKya26X",
              },
              href: "https://api.spotify.com/v1/artists/6jJ0s89eD6GaHleKKya26X",
              id: "6jJ0s89eD6GaHleKKya26X",
              name: "Katy Perry",
              type: "artist",
              uri: "spotify:artist:6jJ0s89eD6GaHleKKya26X",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/5BvgP623rtvlc0HDcpzquz",
          },
          total_tracks: 19,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/6jJ0s89eD6GaHleKKya26X",
            },
            href: "https://api.spotify.com/v1/artists/6jJ0s89eD6GaHleKKya26X",
            id: "6jJ0s89eD6GaHleKKya26X",
            name: "Katy Perry",
            type: "artist",
            uri: "spotify:artist:6jJ0s89eD6GaHleKKya26X",
          },
        ],
        disc_number: 1,
        track_number: 4,
        duration_ms: 227880,
        external_ids: {
          isrc: "USCA21001262",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/4lCv7b86sLynZbXhfScfm2",
        },
        href: "https://api.spotify.com/v1/tracks/4lCv7b86sLynZbXhfScfm2",
        id: "4lCv7b86sLynZbXhfScfm2",
        name: "Firework",
        uri: "spotify:track:4lCv7b86sLynZbXhfScfm2",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:37:27Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/7strNUlU6xZqlVWBNUdOYv",
          id: "7strNUlU6xZqlVWBNUdOYv",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273ce70cb2d7063cf869f9f1239",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02ce70cb2d7063cf869f9f1239",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851ce70cb2d7063cf869f9f1239",
              width: 64,
              height: 64,
            },
          ],
          name: "Hands All Over",
          release_date: "2010",
          release_date_precision: "year",
          uri: "spotify:album:7strNUlU6xZqlVWBNUdOYv",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/04gDigrS5kc9YWfZHwBETP",
              },
              href: "https://api.spotify.com/v1/artists/04gDigrS5kc9YWfZHwBETP",
              id: "04gDigrS5kc9YWfZHwBETP",
              name: "Maroon 5",
              type: "artist",
              uri: "spotify:artist:04gDigrS5kc9YWfZHwBETP",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/7strNUlU6xZqlVWBNUdOYv",
          },
          total_tracks: 13,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/04gDigrS5kc9YWfZHwBETP",
            },
            href: "https://api.spotify.com/v1/artists/04gDigrS5kc9YWfZHwBETP",
            id: "04gDigrS5kc9YWfZHwBETP",
            name: "Maroon 5",
            type: "artist",
            uri: "spotify:artist:04gDigrS5kc9YWfZHwBETP",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/1l7ZsJRRS8wlW3WfJfPfNS",
            },
            href: "https://api.spotify.com/v1/artists/1l7ZsJRRS8wlW3WfJfPfNS",
            id: "1l7ZsJRRS8wlW3WfJfPfNS",
            name: "Christina Aguilera",
            type: "artist",
            uri: "spotify:artist:1l7ZsJRRS8wlW3WfJfPfNS",
          },
        ],
        disc_number: 1,
        track_number: 13,
        duration_ms: 201160,
        external_ids: {
          isrc: "USUM71109132",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/7LcfRTgAVTs5pQGEQgUEzN",
        },
        href: "https://api.spotify.com/v1/tracks/7LcfRTgAVTs5pQGEQgUEzN",
        id: "7LcfRTgAVTs5pQGEQgUEzN",
        name: 'Moves Like Jagger - Studio Recording From "The Voice" Performance',
        uri: "spotify:track:7LcfRTgAVTs5pQGEQgUEzN",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:37:35Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/59eUYETmE1zi31ESb3SUkI",
          id: "59eUYETmE1zi31ESb3SUkI",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273519241bcfc352fc3eaaac5db",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02519241bcfc352fc3eaaac5db",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851519241bcfc352fc3eaaac5db",
              width: 64,
              height: 64,
            },
          ],
          name: "Everything Is 4",
          release_date: "2015-05-29",
          release_date_precision: "day",
          uri: "spotify:album:59eUYETmE1zi31ESb3SUkI",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/07YZf4WDAMNwqr4jfgOZ8y",
              },
              href: "https://api.spotify.com/v1/artists/07YZf4WDAMNwqr4jfgOZ8y",
              id: "07YZf4WDAMNwqr4jfgOZ8y",
              name: "Jason Derulo",
              type: "artist",
              uri: "spotify:artist:07YZf4WDAMNwqr4jfgOZ8y",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/59eUYETmE1zi31ESb3SUkI",
          },
          total_tracks: 11,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/07YZf4WDAMNwqr4jfgOZ8y",
            },
            href: "https://api.spotify.com/v1/artists/07YZf4WDAMNwqr4jfgOZ8y",
            id: "07YZf4WDAMNwqr4jfgOZ8y",
            name: "Jason Derulo",
            type: "artist",
            uri: "spotify:artist:07YZf4WDAMNwqr4jfgOZ8y",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 207719,
        external_ids: {
          isrc: "USWB11503046",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/7oGZAicScQt96OAW4AruYy",
        },
        href: "https://api.spotify.com/v1/tracks/7oGZAicScQt96OAW4AruYy",
        id: "7oGZAicScQt96OAW4AruYy",
        name: "Want to Want Me",
        uri: "spotify:track:7oGZAicScQt96OAW4AruYy",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:37:43Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "compilation",
          href: "https://api.spotify.com/v1/albums/6HRfL00lkjpQoGirvWhj4q",
          id: "6HRfL00lkjpQoGirvWhj4q",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2733040be5087e7d3a5d85315d7",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e023040be5087e7d3a5d85315d7",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048513040be5087e7d3a5d85315d7",
              width: 64,
              height: 64,
            },
          ],
          name: "Discover More Classic Rock",
          release_date: "2020-08-10",
          release_date_precision: "day",
          uri: "spotify:album:6HRfL00lkjpQoGirvWhj4q",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/0LyfQWJT6nXafLPZqxe9Of",
              },
              href: "https://api.spotify.com/v1/artists/0LyfQWJT6nXafLPZqxe9Of",
              id: "0LyfQWJT6nXafLPZqxe9Of",
              name: "Various Artists",
              type: "artist",
              uri: "spotify:artist:0LyfQWJT6nXafLPZqxe9Of",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/6HRfL00lkjpQoGirvWhj4q",
          },
          total_tracks: 29,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
            },
            href: "https://api.spotify.com/v1/artists/1dfeR4HaWDbWqFHLkxsg1d",
            id: "1dfeR4HaWDbWqFHLkxsg1d",
            name: "Queen",
            type: "artist",
            uri: "spotify:artist:1dfeR4HaWDbWqFHLkxsg1d",
          },
        ],
        disc_number: 1,
        track_number: 7,
        duration_ms: 209160,
        external_ids: {
          isrc: "GBCEG9400014",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/0DrDcqWpokMlhKYJSwoT4B",
        },
        href: "https://api.spotify.com/v1/tracks/0DrDcqWpokMlhKYJSwoT4B",
        id: "0DrDcqWpokMlhKYJSwoT4B",
        name: "Don't Stop Me Now",
        uri: "spotify:track:0DrDcqWpokMlhKYJSwoT4B",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:38:33Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/6htgf3qv7vGcsdxLCDxKp8",
          id: "6htgf3qv7vGcsdxLCDxKp8",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273b2b2747c89d2157b0b29fb6a",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02b2b2747c89d2157b0b29fb6a",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851b2b2747c89d2157b0b29fb6a",
              width: 64,
              height: 64,
            },
          ],
          name: "Night Visions",
          release_date: "2012-09-04",
          release_date_precision: "day",
          uri: "spotify:album:6htgf3qv7vGcsdxLCDxKp8",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
              },
              href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
              id: "53XhwfbYqKCa1cC15pYq2q",
              name: "Imagine Dragons",
              type: "artist",
              uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/6htgf3qv7vGcsdxLCDxKp8",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
            },
            href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
            id: "53XhwfbYqKCa1cC15pYq2q",
            name: "Imagine Dragons",
            type: "artist",
            uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 186813,
        external_ids: {
          isrc: "USUM71201074",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/4G8gkOterJn0Ywt6uhqbhp",
        },
        href: "https://api.spotify.com/v1/tracks/4G8gkOterJn0Ywt6uhqbhp",
        id: "4G8gkOterJn0Ywt6uhqbhp",
        name: "Radioactive",
        uri: "spotify:track:4G8gkOterJn0Ywt6uhqbhp",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:38:53Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/1uyf3l2d4XYwiEqAb7t7fX",
          id: "1uyf3l2d4XYwiEqAb7t7fX",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2737039c1c841fc3dfa2ad8a0d8",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e027039c1c841fc3dfa2ad8a0d8",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048517039c1c841fc3dfa2ad8a0d8",
              width: 64,
              height: 64,
            },
          ],
          name: "Doo-Wops & Hooligans",
          release_date: "2010-05-11",
          release_date_precision: "day",
          uri: "spotify:album:1uyf3l2d4XYwiEqAb7t7fX",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/0du5cEVh5yTK9QJze8zA0C",
              },
              href: "https://api.spotify.com/v1/artists/0du5cEVh5yTK9QJze8zA0C",
              id: "0du5cEVh5yTK9QJze8zA0C",
              name: "Bruno Mars",
              type: "artist",
              uri: "spotify:artist:0du5cEVh5yTK9QJze8zA0C",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/1uyf3l2d4XYwiEqAb7t7fX",
          },
          total_tracks: 10,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/0du5cEVh5yTK9QJze8zA0C",
            },
            href: "https://api.spotify.com/v1/artists/0du5cEVh5yTK9QJze8zA0C",
            id: "0du5cEVh5yTK9QJze8zA0C",
            name: "Bruno Mars",
            type: "artist",
            uri: "spotify:artist:0du5cEVh5yTK9QJze8zA0C",
          },
        ],
        disc_number: 1,
        track_number: 2,
        duration_ms: 220734,
        external_ids: {
          isrc: "USAT21001269",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/7BqBn9nzAq8spo5e7cZ0dJ",
        },
        href: "https://api.spotify.com/v1/tracks/7BqBn9nzAq8spo5e7cZ0dJ",
        id: "7BqBn9nzAq8spo5e7cZ0dJ",
        name: "Just the Way You Are",
        uri: "spotify:track:7BqBn9nzAq8spo5e7cZ0dJ",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:47:44Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/0wvQovgaVU99eqw8n3g22S",
          id: "0wvQovgaVU99eqw8n3g22S",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273dafd4b9261a1ab9acd53a53d",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02dafd4b9261a1ab9acd53a53d",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851dafd4b9261a1ab9acd53a53d",
              width: 64,
              height: 64,
            },
          ],
          name: "Backstreet Boys",
          release_date: "1996",
          release_date_precision: "year",
          uri: "spotify:album:0wvQovgaVU99eqw8n3g22S",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/5rSXSAkZ67PYJSvpUpkOr7",
              },
              href: "https://api.spotify.com/v1/artists/5rSXSAkZ67PYJSvpUpkOr7",
              id: "5rSXSAkZ67PYJSvpUpkOr7",
              name: "Backstreet Boys",
              type: "artist",
              uri: "spotify:artist:5rSXSAkZ67PYJSvpUpkOr7",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/0wvQovgaVU99eqw8n3g22S",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/5rSXSAkZ67PYJSvpUpkOr7",
            },
            href: "https://api.spotify.com/v1/artists/5rSXSAkZ67PYJSvpUpkOr7",
            id: "5rSXSAkZ67PYJSvpUpkOr7",
            name: "Backstreet Boys",
            type: "artist",
            uri: "spotify:artist:5rSXSAkZ67PYJSvpUpkOr7",
          },
        ],
        disc_number: 1,
        track_number: 4,
        duration_ms: 287293,
        external_ids: {
          isrc: "USJI19710084",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/5WTxbyWTpoqhdxEN2szOnl",
        },
        href: "https://api.spotify.com/v1/tracks/5WTxbyWTpoqhdxEN2szOnl",
        id: "5WTxbyWTpoqhdxEN2szOnl",
        name: "Everybody (Backstreet's Back) - Extended Version",
        uri: "spotify:track:5WTxbyWTpoqhdxEN2szOnl",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:47:58Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/7i1Ej2Ix9aIiLKqhNwAB2l",
          id: "7i1Ej2Ix9aIiLKqhNwAB2l",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2739d41d73f973cb817462e068a",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e029d41d73f973cb817462e068a",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048519d41d73f973cb817462e068a",
              width: 64,
              height: 64,
            },
          ],
          name: "Overexposed (Deluxe)",
          release_date: "2012-01-01",
          release_date_precision: "day",
          uri: "spotify:album:7i1Ej2Ix9aIiLKqhNwAB2l",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/04gDigrS5kc9YWfZHwBETP",
              },
              href: "https://api.spotify.com/v1/artists/04gDigrS5kc9YWfZHwBETP",
              id: "04gDigrS5kc9YWfZHwBETP",
              name: "Maroon 5",
              type: "artist",
              uri: "spotify:artist:04gDigrS5kc9YWfZHwBETP",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/7i1Ej2Ix9aIiLKqhNwAB2l",
          },
          total_tracks: 15,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/04gDigrS5kc9YWfZHwBETP",
            },
            href: "https://api.spotify.com/v1/artists/04gDigrS5kc9YWfZHwBETP",
            id: "04gDigrS5kc9YWfZHwBETP",
            name: "Maroon 5",
            type: "artist",
            uri: "spotify:artist:04gDigrS5kc9YWfZHwBETP",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/137W8MRPWKqSmrBGDBFSop",
            },
            href: "https://api.spotify.com/v1/artists/137W8MRPWKqSmrBGDBFSop",
            id: "137W8MRPWKqSmrBGDBFSop",
            name: "Wiz Khalifa",
            type: "artist",
            uri: "spotify:artist:137W8MRPWKqSmrBGDBFSop",
          },
        ],
        disc_number: 1,
        track_number: 2,
        duration_ms: 231373,
        external_ids: {
          isrc: "USUM71203481",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/4cdgQp78RyRzI04Bmw8o44",
        },
        href: "https://api.spotify.com/v1/tracks/4cdgQp78RyRzI04Bmw8o44",
        id: "4cdgQp78RyRzI04Bmw8o44",
        name: "Payphone - Edit",
        uri: "spotify:track:4cdgQp78RyRzI04Bmw8o44",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
  ],
  demo2: [
    {
      added_at: "2026-07-05T18:32:37Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "single",
          href: "https://api.spotify.com/v1/albums/0o8eTz3nX1F9D8QzmbFZCv",
          id: "0o8eTz3nX1F9D8QzmbFZCv",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2732ccc327ed424f1f4b46d7aeb",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e022ccc327ed424f1f4b46d7aeb",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048512ccc327ed424f1f4b46d7aeb",
              width: 64,
              height: 64,
            },
          ],
          name: "Legends Never Die (feat. Against The Current)",
          release_date: "2017-09-15",
          release_date_precision: "day",
          uri: "spotify:album:0o8eTz3nX1F9D8QzmbFZCv",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/47mIJdHORyRerp4os813jD",
              },
              href: "https://api.spotify.com/v1/artists/47mIJdHORyRerp4os813jD",
              id: "47mIJdHORyRerp4os813jD",
              name: "League of Legends",
              type: "artist",
              uri: "spotify:artist:47mIJdHORyRerp4os813jD",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/0o8eTz3nX1F9D8QzmbFZCv",
          },
          total_tracks: 1,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/47mIJdHORyRerp4os813jD",
            },
            href: "https://api.spotify.com/v1/artists/47mIJdHORyRerp4os813jD",
            id: "47mIJdHORyRerp4os813jD",
            name: "League of Legends",
            type: "artist",
            uri: "spotify:artist:47mIJdHORyRerp4os813jD",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/6yhD1KjhLxIETFF7vIRf8B",
            },
            href: "https://api.spotify.com/v1/artists/6yhD1KjhLxIETFF7vIRf8B",
            id: "6yhD1KjhLxIETFF7vIRf8B",
            name: "Against The Current",
            type: "artist",
            uri: "spotify:artist:6yhD1KjhLxIETFF7vIRf8B",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 235000,
        external_ids: {
          isrc: "QMAF31500062",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/04pjfS3YIK6gXjxi1zHeZa",
        },
        href: "https://api.spotify.com/v1/tracks/04pjfS3YIK6gXjxi1zHeZa",
        id: "04pjfS3YIK6gXjxi1zHeZa",
        name: "Legends Never Die (feat. Against the Current)",
        uri: "spotify:track:04pjfS3YIK6gXjxi1zHeZa",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:33:10Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/4JPguzRps3kuWDD5GS6oXr",
          id: "4JPguzRps3kuWDD5GS6oXr",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2730c13d3d5a503c84fcc60ae94",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e020c13d3d5a503c84fcc60ae94",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048510c13d3d5a503c84fcc60ae94",
              width: 64,
              height: 64,
            },
          ],
          name: "Memories...Do Not Open",
          release_date: "2017-04-07",
          release_date_precision: "day",
          uri: "spotify:album:4JPguzRps3kuWDD5GS6oXr",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/69GGBxA162lTqCwzJG5jLp",
              },
              href: "https://api.spotify.com/v1/artists/69GGBxA162lTqCwzJG5jLp",
              id: "69GGBxA162lTqCwzJG5jLp",
              name: "The Chainsmokers",
              type: "artist",
              uri: "spotify:artist:69GGBxA162lTqCwzJG5jLp",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/4JPguzRps3kuWDD5GS6oXr",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/69GGBxA162lTqCwzJG5jLp",
            },
            href: "https://api.spotify.com/v1/artists/69GGBxA162lTqCwzJG5jLp",
            id: "69GGBxA162lTqCwzJG5jLp",
            name: "The Chainsmokers",
            type: "artist",
            uri: "spotify:artist:69GGBxA162lTqCwzJG5jLp",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/4gzpq5DPGxSnKTe4SA8HAU",
            },
            href: "https://api.spotify.com/v1/artists/4gzpq5DPGxSnKTe4SA8HAU",
            id: "4gzpq5DPGxSnKTe4SA8HAU",
            name: "Coldplay",
            type: "artist",
            uri: "spotify:artist:4gzpq5DPGxSnKTe4SA8HAU",
          },
        ],
        disc_number: 1,
        track_number: 5,
        duration_ms: 247160,
        external_ids: {
          isrc: "USQX91700278",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/6RUKPb4LETWmmr3iAEQktW",
        },
        href: "https://api.spotify.com/v1/tracks/6RUKPb4LETWmmr3iAEQktW",
        id: "6RUKPb4LETWmmr3iAEQktW",
        name: "Something Just Like This",
        uri: "spotify:track:6RUKPb4LETWmmr3iAEQktW",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:33:24Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/6htgf3qv7vGcsdxLCDxKp8",
          id: "6htgf3qv7vGcsdxLCDxKp8",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273b2b2747c89d2157b0b29fb6a",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02b2b2747c89d2157b0b29fb6a",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851b2b2747c89d2157b0b29fb6a",
              width: 64,
              height: 64,
            },
          ],
          name: "Night Visions",
          release_date: "2012-09-04",
          release_date_precision: "day",
          uri: "spotify:album:6htgf3qv7vGcsdxLCDxKp8",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
              },
              href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
              id: "53XhwfbYqKCa1cC15pYq2q",
              name: "Imagine Dragons",
              type: "artist",
              uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/6htgf3qv7vGcsdxLCDxKp8",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
            },
            href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
            id: "53XhwfbYqKCa1cC15pYq2q",
            name: "Imagine Dragons",
            type: "artist",
            uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
          },
        ],
        disc_number: 1,
        track_number: 4,
        duration_ms: 175200,
        external_ids: {
          isrc: "USUM71201071",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/3LlAyCYU26dvFZBDUIMb7a",
        },
        href: "https://api.spotify.com/v1/tracks/3LlAyCYU26dvFZBDUIMb7a",
        id: "3LlAyCYU26dvFZBDUIMb7a",
        name: "Demons",
        uri: "spotify:track:3LlAyCYU26dvFZBDUIMb7a",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:33:32Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/2bbhW5ifCwOYM8DMkqoYBF",
          id: "2bbhW5ifCwOYM8DMkqoYBF",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273e80e7dbce3996a1ae5967751",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02e80e7dbce3996a1ae5967751",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851e80e7dbce3996a1ae5967751",
              width: 64,
              height: 64,
            },
          ],
          name: "Native",
          release_date: "2014-01-01",
          release_date_precision: "day",
          uri: "spotify:album:2bbhW5ifCwOYM8DMkqoYBF",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/5Pwc4xIPtQLFEnJriah9YJ",
              },
              href: "https://api.spotify.com/v1/artists/5Pwc4xIPtQLFEnJriah9YJ",
              id: "5Pwc4xIPtQLFEnJriah9YJ",
              name: "OneRepublic",
              type: "artist",
              uri: "spotify:artist:5Pwc4xIPtQLFEnJriah9YJ",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/2bbhW5ifCwOYM8DMkqoYBF",
          },
          total_tracks: 15,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/5Pwc4xIPtQLFEnJriah9YJ",
            },
            href: "https://api.spotify.com/v1/artists/5Pwc4xIPtQLFEnJriah9YJ",
            id: "5Pwc4xIPtQLFEnJriah9YJ",
            name: "OneRepublic",
            type: "artist",
            uri: "spotify:artist:5Pwc4xIPtQLFEnJriah9YJ",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 257840,
        external_ids: {
          isrc: "USUM71301306",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/6sy3LkhNFjJWlaeSMNwQ62",
        },
        href: "https://api.spotify.com/v1/tracks/6sy3LkhNFjJWlaeSMNwQ62",
        id: "6sy3LkhNFjJWlaeSMNwQ62",
        name: "Counting Stars",
        uri: "spotify:track:6sy3LkhNFjJWlaeSMNwQ62",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:33:44Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/63eaHsLLsW1e5ISNf7ISZy",
          id: "63eaHsLLsW1e5ISNf7ISZy",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b27344287246ea331e6f7b0ef8a9",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e0244287246ea331e6f7b0ef8a9",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d0000485144287246ea331e6f7b0ef8a9",
              width: 64,
              height: 64,
            },
          ],
          name: "#3",
          release_date: "2012-10-09",
          release_date_precision: "day",
          uri: "spotify:album:63eaHsLLsW1e5ISNf7ISZy",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/3AQRLZ9PuTAozP28Skbq8V",
              },
              href: "https://api.spotify.com/v1/artists/3AQRLZ9PuTAozP28Skbq8V",
              id: "3AQRLZ9PuTAozP28Skbq8V",
              name: "The Script",
              type: "artist",
              uri: "spotify:artist:3AQRLZ9PuTAozP28Skbq8V",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/63eaHsLLsW1e5ISNf7ISZy",
          },
          total_tracks: 10,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/3AQRLZ9PuTAozP28Skbq8V",
            },
            href: "https://api.spotify.com/v1/artists/3AQRLZ9PuTAozP28Skbq8V",
            id: "3AQRLZ9PuTAozP28Skbq8V",
            name: "The Script",
            type: "artist",
            uri: "spotify:artist:3AQRLZ9PuTAozP28Skbq8V",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/085pc2PYOi8bGKj0PNjekA",
            },
            href: "https://api.spotify.com/v1/artists/085pc2PYOi8bGKj0PNjekA",
            id: "085pc2PYOi8bGKj0PNjekA",
            name: "will.i.am",
            type: "artist",
            uri: "spotify:artist:085pc2PYOi8bGKj0PNjekA",
          },
        ],
        disc_number: 1,
        track_number: 3,
        duration_ms: 202530,
        external_ids: {
          isrc: "GBARL1201055",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/1X1DWw2pcNZ8zSub3uhlNz",
        },
        href: "https://api.spotify.com/v1/tracks/1X1DWw2pcNZ8zSub3uhlNz",
        id: "1X1DWw2pcNZ8zSub3uhlNz",
        name: "Hall of Fame (feat. will.i.am)",
        uri: "spotify:track:1X1DWw2pcNZ8zSub3uhlNz",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:34:36Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/6htgf3qv7vGcsdxLCDxKp8",
          id: "6htgf3qv7vGcsdxLCDxKp8",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273b2b2747c89d2157b0b29fb6a",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02b2b2747c89d2157b0b29fb6a",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851b2b2747c89d2157b0b29fb6a",
              width: 64,
              height: 64,
            },
          ],
          name: "Night Visions",
          release_date: "2012-09-04",
          release_date_precision: "day",
          uri: "spotify:album:6htgf3qv7vGcsdxLCDxKp8",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
              },
              href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
              id: "53XhwfbYqKCa1cC15pYq2q",
              name: "Imagine Dragons",
              type: "artist",
              uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/6htgf3qv7vGcsdxLCDxKp8",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
            },
            href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
            id: "53XhwfbYqKCa1cC15pYq2q",
            name: "Imagine Dragons",
            type: "artist",
            uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 186813,
        external_ids: {
          isrc: "USUM71201074",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/4G8gkOterJn0Ywt6uhqbhp",
        },
        href: "https://api.spotify.com/v1/tracks/4G8gkOterJn0Ywt6uhqbhp",
        id: "4G8gkOterJn0Ywt6uhqbhp",
        name: "Radioactive",
        uri: "spotify:track:4G8gkOterJn0Ywt6uhqbhp",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:34:50Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/33pt9HBdGlAbRGBHQgsZsU",
          id: "33pt9HBdGlAbRGBHQgsZsU",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2735675e83f707f1d7271e5cf8a",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e025675e83f707f1d7271e5cf8a",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048515675e83f707f1d7271e5cf8a",
              width: 64,
              height: 64,
            },
          ],
          name: "Evolve",
          release_date: "2017-06-23",
          release_date_precision: "day",
          uri: "spotify:album:33pt9HBdGlAbRGBHQgsZsU",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
              },
              href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
              id: "53XhwfbYqKCa1cC15pYq2q",
              name: "Imagine Dragons",
              type: "artist",
              uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/33pt9HBdGlAbRGBHQgsZsU",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
            },
            href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
            id: "53XhwfbYqKCa1cC15pYq2q",
            name: "Imagine Dragons",
            type: "artist",
            uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
          },
        ],
        disc_number: 1,
        track_number: 3,
        duration_ms: 201240,
        external_ids: {
          isrc: "USUM71703515",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/6Qn5zhYkTa37e91HC1D7lb",
        },
        href: "https://api.spotify.com/v1/tracks/6Qn5zhYkTa37e91HC1D7lb",
        id: "6Qn5zhYkTa37e91HC1D7lb",
        name: "Whatever It Takes",
        uri: "spotify:track:6Qn5zhYkTa37e91HC1D7lb",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:35:02Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "single",
          href: "https://api.spotify.com/v1/albums/7pcintwSauwS9wBOFusSeI",
          id: "7pcintwSauwS9wBOFusSeI",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273aaf90aa36f04a09551ff70f2",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02aaf90aa36f04a09551ff70f2",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851aaf90aa36f04a09551ff70f2",
              width: 64,
              height: 64,
            },
          ],
          name: "Warriors",
          release_date: "2020-01-10",
          release_date_precision: "day",
          uri: "spotify:album:7pcintwSauwS9wBOFusSeI",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/47mIJdHORyRerp4os813jD",
              },
              href: "https://api.spotify.com/v1/artists/47mIJdHORyRerp4os813jD",
              id: "47mIJdHORyRerp4os813jD",
              name: "League of Legends",
              type: "artist",
              uri: "spotify:artist:47mIJdHORyRerp4os813jD",
            },
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/4SGDDnlwi5G42HTGzYl2Fc",
              },
              href: "https://api.spotify.com/v1/artists/4SGDDnlwi5G42HTGzYl2Fc",
              id: "4SGDDnlwi5G42HTGzYl2Fc",
              name: "2WEI",
              type: "artist",
              uri: "spotify:artist:4SGDDnlwi5G42HTGzYl2Fc",
            },
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/0zJa53LLSg4TcZ5Lm4zFB8",
              },
              href: "https://api.spotify.com/v1/artists/0zJa53LLSg4TcZ5Lm4zFB8",
              id: "0zJa53LLSg4TcZ5Lm4zFB8",
              name: "Edda Hayes",
              type: "artist",
              uri: "spotify:artist:0zJa53LLSg4TcZ5Lm4zFB8",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/7pcintwSauwS9wBOFusSeI",
          },
          total_tracks: 1,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/47mIJdHORyRerp4os813jD",
            },
            href: "https://api.spotify.com/v1/artists/47mIJdHORyRerp4os813jD",
            id: "47mIJdHORyRerp4os813jD",
            name: "League of Legends",
            type: "artist",
            uri: "spotify:artist:47mIJdHORyRerp4os813jD",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/4SGDDnlwi5G42HTGzYl2Fc",
            },
            href: "https://api.spotify.com/v1/artists/4SGDDnlwi5G42HTGzYl2Fc",
            id: "4SGDDnlwi5G42HTGzYl2Fc",
            name: "2WEI",
            type: "artist",
            uri: "spotify:artist:4SGDDnlwi5G42HTGzYl2Fc",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/0zJa53LLSg4TcZ5Lm4zFB8",
            },
            href: "https://api.spotify.com/v1/artists/0zJa53LLSg4TcZ5Lm4zFB8",
            id: "0zJa53LLSg4TcZ5Lm4zFB8",
            name: "Edda Hayes",
            type: "artist",
            uri: "spotify:artist:0zJa53LLSg4TcZ5Lm4zFB8",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 204586,
        external_ids: {
          isrc: "QZH6S1900254",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/5yn8iZezcZ6aAhDKAYcN0o",
        },
        href: "https://api.spotify.com/v1/tracks/5yn8iZezcZ6aAhDKAYcN0o",
        id: "5yn8iZezcZ6aAhDKAYcN0o",
        name: "Warriors",
        uri: "spotify:track:5yn8iZezcZ6aAhDKAYcN0o",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:35:36Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/022DrG7Wp2PSCwzuD0bSzT",
          id: "022DrG7Wp2PSCwzuD0bSzT",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2733cf1c1dbcfa3f1ab7282719b",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e023cf1c1dbcfa3f1ab7282719b",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048513cf1c1dbcfa3f1ab7282719b",
              width: 64,
              height: 64,
            },
          ],
          name: "American Beauty/American Psycho",
          release_date: "2015-01-16",
          release_date_precision: "day",
          uri: "spotify:album:022DrG7Wp2PSCwzuD0bSzT",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/4UXqAaa6dQYAk18Lv7PEgX",
              },
              href: "https://api.spotify.com/v1/artists/4UXqAaa6dQYAk18Lv7PEgX",
              id: "4UXqAaa6dQYAk18Lv7PEgX",
              name: "Fall Out Boy",
              type: "artist",
              uri: "spotify:artist:4UXqAaa6dQYAk18Lv7PEgX",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/022DrG7Wp2PSCwzuD0bSzT",
          },
          total_tracks: 11,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/4UXqAaa6dQYAk18Lv7PEgX",
            },
            href: "https://api.spotify.com/v1/artists/4UXqAaa6dQYAk18Lv7PEgX",
            id: "4UXqAaa6dQYAk18Lv7PEgX",
            name: "Fall Out Boy",
            type: "artist",
            uri: "spotify:artist:4UXqAaa6dQYAk18Lv7PEgX",
          },
        ],
        disc_number: 1,
        track_number: 3,
        duration_ms: 228360,
        external_ids: {
          isrc: "USUM71412644",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/04aAxqtGp5pv12UXAg4pkq",
        },
        href: "https://api.spotify.com/v1/tracks/04aAxqtGp5pv12UXAg4pkq",
        id: "04aAxqtGp5pv12UXAg4pkq",
        name: "Centuries",
        uri: "spotify:track:04aAxqtGp5pv12UXAg4pkq",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:35:16Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/4PT9VulQaQP6XR1xBI2x1W",
          id: "4PT9VulQaQP6XR1xBI2x1W",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2734e2755e7a96ec5e062c76aac",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e024e2755e7a96ec5e062c76aac",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048514e2755e7a96ec5e062c76aac",
              width: 64,
              height: 64,
            },
          ],
          name: "Eye Of The Tiger",
          release_date: "1982",
          release_date_precision: "year",
          uri: "spotify:album:4PT9VulQaQP6XR1xBI2x1W",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/26bcq2nyj5GB7uRr558iQg",
              },
              href: "https://api.spotify.com/v1/artists/26bcq2nyj5GB7uRr558iQg",
              id: "26bcq2nyj5GB7uRr558iQg",
              name: "Survivor",
              type: "artist",
              uri: "spotify:artist:26bcq2nyj5GB7uRr558iQg",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/4PT9VulQaQP6XR1xBI2x1W",
          },
          total_tracks: 9,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/26bcq2nyj5GB7uRr558iQg",
            },
            href: "https://api.spotify.com/v1/artists/26bcq2nyj5GB7uRr558iQg",
            id: "26bcq2nyj5GB7uRr558iQg",
            name: "Survivor",
            type: "artist",
            uri: "spotify:artist:26bcq2nyj5GB7uRr558iQg",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 243773,
        external_ids: {
          isrc: "USVR19300001",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/2HHtWyy5CgaQbC7XSoOb0e",
        },
        href: "https://api.spotify.com/v1/tracks/2HHtWyy5CgaQbC7XSoOb0e",
        id: "2HHtWyy5CgaQbC7XSoOb0e",
        name: "Eye of the Tiger",
        uri: "spotify:track:2HHtWyy5CgaQbC7XSoOb0e",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
  ],
  demo3: [
    {
      added_at: "2026-07-05T17:55:07Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/29blfJv8AddJrjuG3DpE13",
          id: "29blfJv8AddJrjuG3DpE13",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273a111f7769013f1731e9c697c",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02a111f7769013f1731e9c697c",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851a111f7769013f1731e9c697c",
              width: 64,
              height: 64,
            },
          ],
          name: "Kiss (Deluxe)",
          release_date: "2012-01-01",
          release_date_precision: "day",
          uri: "spotify:album:29blfJv8AddJrjuG3DpE13",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/6sFIWsNpZYqfjUpaCgueju",
              },
              href: "https://api.spotify.com/v1/artists/6sFIWsNpZYqfjUpaCgueju",
              id: "6sFIWsNpZYqfjUpaCgueju",
              name: "Carly Rae Jepsen",
              type: "artist",
              uri: "spotify:artist:6sFIWsNpZYqfjUpaCgueju",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/29blfJv8AddJrjuG3DpE13",
          },
          total_tracks: 15,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/6sFIWsNpZYqfjUpaCgueju",
            },
            href: "https://api.spotify.com/v1/artists/6sFIWsNpZYqfjUpaCgueju",
            id: "6sFIWsNpZYqfjUpaCgueju",
            name: "Carly Rae Jepsen",
            type: "artist",
            uri: "spotify:artist:6sFIWsNpZYqfjUpaCgueju",
          },
        ],
        disc_number: 1,
        track_number: 3,
        duration_ms: 193400,
        external_ids: {
          isrc: "CAB391100615",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/3TGRqZ0a2l1LRblBkJoaDx",
        },
        href: "https://api.spotify.com/v1/tracks/3TGRqZ0a2l1LRblBkJoaDx",
        id: "3TGRqZ0a2l1LRblBkJoaDx",
        name: "Call Me Maybe",
        uri: "spotify:track:3TGRqZ0a2l1LRblBkJoaDx",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:28:29Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/3T4tUhGYeRNVUGevb0wThu",
          id: "3T4tUhGYeRNVUGevb0wThu",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02ba5db46f4b838ef6027e6f96",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851ba5db46f4b838ef6027e6f96",
              width: 64,
              height: 64,
            },
          ],
          name: "÷ (Deluxe)",
          release_date: "2017-03-03",
          release_date_precision: "day",
          uri: "spotify:album:3T4tUhGYeRNVUGevb0wThu",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
              },
              href: "https://api.spotify.com/v1/artists/6eUKZXaKkcviH0Ku9w2n3V",
              id: "6eUKZXaKkcviH0Ku9w2n3V",
              name: "Ed Sheeran",
              type: "artist",
              uri: "spotify:artist:6eUKZXaKkcviH0Ku9w2n3V",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/3T4tUhGYeRNVUGevb0wThu",
          },
          total_tracks: 16,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
            },
            href: "https://api.spotify.com/v1/artists/6eUKZXaKkcviH0Ku9w2n3V",
            id: "6eUKZXaKkcviH0Ku9w2n3V",
            name: "Ed Sheeran",
            type: "artist",
            uri: "spotify:artist:6eUKZXaKkcviH0Ku9w2n3V",
          },
        ],
        disc_number: 1,
        track_number: 4,
        duration_ms: 233712,
        external_ids: {
          isrc: "GBAHS1600463",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3",
        },
        href: "https://api.spotify.com/v1/tracks/7qiZfU4dY1lWllzX7mPBI3",
        id: "7qiZfU4dY1lWllzX7mPBI3",
        name: "Shape of You",
        uri: "spotify:track:7qiZfU4dY1lWllzX7mPBI3",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:28:48Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/3vLaOYCNCzngDf8QdBg2V1",
          id: "3vLaOYCNCzngDf8QdBg2V1",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2739860171ddfee17f77a570cf6",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e029860171ddfee17f77a570cf6",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048519860171ddfee17f77a570cf6",
              width: 64,
              height: 64,
            },
          ],
          name: "Uptown Special",
          release_date: "2015-01-12",
          release_date_precision: "day",
          uri: "spotify:album:3vLaOYCNCzngDf8QdBg2V1",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/3hv9jJF3adDNsBSIQDqcjp",
              },
              href: "https://api.spotify.com/v1/artists/3hv9jJF3adDNsBSIQDqcjp",
              id: "3hv9jJF3adDNsBSIQDqcjp",
              name: "Mark Ronson",
              type: "artist",
              uri: "spotify:artist:3hv9jJF3adDNsBSIQDqcjp",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/3vLaOYCNCzngDf8QdBg2V1",
          },
          total_tracks: 11,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/3hv9jJF3adDNsBSIQDqcjp",
            },
            href: "https://api.spotify.com/v1/artists/3hv9jJF3adDNsBSIQDqcjp",
            id: "3hv9jJF3adDNsBSIQDqcjp",
            name: "Mark Ronson",
            type: "artist",
            uri: "spotify:artist:3hv9jJF3adDNsBSIQDqcjp",
          },
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/0du5cEVh5yTK9QJze8zA0C",
            },
            href: "https://api.spotify.com/v1/artists/0du5cEVh5yTK9QJze8zA0C",
            id: "0du5cEVh5yTK9QJze8zA0C",
            name: "Bruno Mars",
            type: "artist",
            uri: "spotify:artist:0du5cEVh5yTK9QJze8zA0C",
          },
        ],
        disc_number: 1,
        track_number: 4,
        duration_ms: 269658,
        external_ids: {
          isrc: "GBARL1401524",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/32OlwWuMpZ6b0aN2RZOeMS",
        },
        href: "https://api.spotify.com/v1/tracks/32OlwWuMpZ6b0aN2RZOeMS",
        id: "32OlwWuMpZ6b0aN2RZOeMS",
        name: "Uptown Funk (feat. Bruno Mars)",
        uri: "spotify:track:32OlwWuMpZ6b0aN2RZOeMS",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:30:14Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "compilation",
          href: "https://api.spotify.com/v1/albums/39BX2EjRCntJmynOMpSJsz",
          id: "39BX2EjRCntJmynOMpSJsz",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273a47dc777d622879e33141ae2",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02a47dc777d622879e33141ae2",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851a47dc777d622879e33141ae2",
              width: 64,
              height: 64,
            },
          ],
          name: "00s House Party",
          release_date: "2019-06-14",
          release_date_precision: "day",
          uri: "spotify:album:39BX2EjRCntJmynOMpSJsz",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/0LyfQWJT6nXafLPZqxe9Of",
              },
              href: "https://api.spotify.com/v1/artists/0LyfQWJT6nXafLPZqxe9Of",
              id: "0LyfQWJT6nXafLPZqxe9Of",
              name: "Various Artists",
              type: "artist",
              uri: "spotify:artist:0LyfQWJT6nXafLPZqxe9Of",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/39BX2EjRCntJmynOMpSJsz",
          },
          total_tracks: 26,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/1HY2Jd0NmPuamShAr6KMms",
            },
            href: "https://api.spotify.com/v1/artists/1HY2Jd0NmPuamShAr6KMms",
            id: "1HY2Jd0NmPuamShAr6KMms",
            name: "Lady Gaga",
            type: "artist",
            uri: "spotify:artist:1HY2Jd0NmPuamShAr6KMms",
          },
        ],
        disc_number: 1,
        track_number: 8,
        duration_ms: 237213,
        external_ids: {
          isrc: "USUM70824409",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/1Vazr394PPfV5sqWl4KjK7",
        },
        href: "https://api.spotify.com/v1/tracks/1Vazr394PPfV5sqWl4KjK7",
        id: "1Vazr394PPfV5sqWl4KjK7",
        name: "Poker Face",
        uri: "spotify:track:1Vazr394PPfV5sqWl4KjK7",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:31:02Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/4yP0hdKOZPNshxUOjY0cZj",
          id: "4yP0hdKOZPNshxUOjY0cZj",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048518863bc11d2aa12b54f5aeb36",
              width: 64,
              height: 64,
            },
          ],
          name: "After Hours",
          release_date: "2020-03-20",
          release_date_precision: "day",
          uri: "spotify:album:4yP0hdKOZPNshxUOjY0cZj",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
              },
              href: "https://api.spotify.com/v1/artists/1Xyo4u8uXC1ZmMpatF05PJ",
              id: "1Xyo4u8uXC1ZmMpatF05PJ",
              name: "The Weeknd",
              type: "artist",
              uri: "spotify:artist:1Xyo4u8uXC1ZmMpatF05PJ",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/4yP0hdKOZPNshxUOjY0cZj",
          },
          total_tracks: 14,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
            },
            href: "https://api.spotify.com/v1/artists/1Xyo4u8uXC1ZmMpatF05PJ",
            id: "1Xyo4u8uXC1ZmMpatF05PJ",
            name: "The Weeknd",
            type: "artist",
            uri: "spotify:artist:1Xyo4u8uXC1ZmMpatF05PJ",
          },
        ],
        disc_number: 1,
        track_number: 9,
        duration_ms: 200040,
        external_ids: {
          isrc: "USUG11904206",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b",
        },
        href: "https://api.spotify.com/v1/tracks/0VjIjW4GlUZAMYd2vXMi3b",
        id: "0VjIjW4GlUZAMYd2vXMi3b",
        name: "Blinding Lights",
        uri: "spotify:track:0VjIjW4GlUZAMYd2vXMi3b",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:31:15Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/3jB9yFDwRe3KhtGnHXJntk",
          id: "3jB9yFDwRe3KhtGnHXJntk",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2731e9a057052d59004caf47e22",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e021e9a057052d59004caf47e22",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048511e9a057052d59004caf47e22",
              width: 64,
              height: 64,
            },
          ],
          name: "PRISM",
          release_date: "2013-01-01",
          release_date_precision: "day",
          uri: "spotify:album:3jB9yFDwRe3KhtGnHXJntk",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/6jJ0s89eD6GaHleKKya26X",
              },
              href: "https://api.spotify.com/v1/artists/6jJ0s89eD6GaHleKKya26X",
              id: "6jJ0s89eD6GaHleKKya26X",
              name: "Katy Perry",
              type: "artist",
              uri: "spotify:artist:6jJ0s89eD6GaHleKKya26X",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/3jB9yFDwRe3KhtGnHXJntk",
          },
          total_tracks: 13,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/6jJ0s89eD6GaHleKKya26X",
            },
            href: "https://api.spotify.com/v1/artists/6jJ0s89eD6GaHleKKya26X",
            id: "6jJ0s89eD6GaHleKKya26X",
            name: "Katy Perry",
            type: "artist",
            uri: "spotify:artist:6jJ0s89eD6GaHleKKya26X",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 223546,
        external_ids: {
          isrc: "USUM71308669",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/27tNWlhdAryQY04Gb2ZhUI",
        },
        href: "https://api.spotify.com/v1/tracks/27tNWlhdAryQY04Gb2ZhUI",
        id: "27tNWlhdAryQY04Gb2ZhUI",
        name: "Roar",
        uri: "spotify:track:27tNWlhdAryQY04Gb2ZhUI",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:31:23Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/33pt9HBdGlAbRGBHQgsZsU",
          id: "33pt9HBdGlAbRGBHQgsZsU",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b2735675e83f707f1d7271e5cf8a",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e025675e83f707f1d7271e5cf8a",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d000048515675e83f707f1d7271e5cf8a",
              width: 64,
              height: 64,
            },
          ],
          name: "Evolve",
          release_date: "2017-06-23",
          release_date_precision: "day",
          uri: "spotify:album:33pt9HBdGlAbRGBHQgsZsU",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
              },
              href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
              id: "53XhwfbYqKCa1cC15pYq2q",
              name: "Imagine Dragons",
              type: "artist",
              uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/33pt9HBdGlAbRGBHQgsZsU",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/53XhwfbYqKCa1cC15pYq2q",
            },
            href: "https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q",
            id: "53XhwfbYqKCa1cC15pYq2q",
            name: "Imagine Dragons",
            type: "artist",
            uri: "spotify:artist:53XhwfbYqKCa1cC15pYq2q",
          },
        ],
        disc_number: 1,
        track_number: 4,
        duration_ms: 204346,
        external_ids: {
          isrc: "USUM71700626",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/0pqnGHJpmpxLKifKRmU6WP",
        },
        href: "https://api.spotify.com/v1/tracks/0pqnGHJpmpxLKifKRmU6WP",
        id: "0pqnGHJpmpxLKifKRmU6WP",
        name: "Believer",
        uri: "spotify:track:0pqnGHJpmpxLKifKRmU6WP",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:31:47Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "compilation",
          href: "https://api.spotify.com/v1/albums/4Qcy60knPmSHjWmOsVVwhL",
          id: "4Qcy60knPmSHjWmOsVVwhL",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273ba84c3e2d930822ae1c3ce22",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02ba84c3e2d930822ae1c3ce22",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851ba84c3e2d930822ae1c3ce22",
              width: 64,
              height: 64,
            },
          ],
          name: "Greatest Hits - We Will Rock You Edition",
          release_date: "2010-06-15",
          release_date_precision: "day",
          uri: "spotify:album:4Qcy60knPmSHjWmOsVVwhL",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
              },
              href: "https://api.spotify.com/v1/artists/1dfeR4HaWDbWqFHLkxsg1d",
              id: "1dfeR4HaWDbWqFHLkxsg1d",
              name: "Queen",
              type: "artist",
              uri: "spotify:artist:1dfeR4HaWDbWqFHLkxsg1d",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/4Qcy60knPmSHjWmOsVVwhL",
          },
          total_tracks: 19,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
            },
            href: "https://api.spotify.com/v1/artists/1dfeR4HaWDbWqFHLkxsg1d",
            id: "1dfeR4HaWDbWqFHLkxsg1d",
            name: "Queen",
            type: "artist",
            uri: "spotify:artist:1dfeR4HaWDbWqFHLkxsg1d",
          },
        ],
        disc_number: 1,
        track_number: 1,
        duration_ms: 354600,
        external_ids: {
          isrc: "GBCEE0100112",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/6vLaKD0HUJ5UtIADG61Fa9",
        },
        href: "https://api.spotify.com/v1/tracks/6vLaKD0HUJ5UtIADG61Fa9",
        id: "6vLaKD0HUJ5UtIADG61Fa9",
        name: "Bohemian Rhapsody - Remastered",
        uri: "spotify:track:6vLaKD0HUJ5UtIADG61Fa9",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:48:27Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: true,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/2Auw0pTT6EcQdvHNimhLQI",
          id: "2Auw0pTT6EcQdvHNimhLQI",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273442b53773d50e1b5369bb16c",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02442b53773d50e1b5369bb16c",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851442b53773d50e1b5369bb16c",
              width: 64,
              height: 64,
            },
          ],
          name: "V",
          release_date: "2014-09-02",
          release_date_precision: "day",
          uri: "spotify:album:2Auw0pTT6EcQdvHNimhLQI",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/04gDigrS5kc9YWfZHwBETP",
              },
              href: "https://api.spotify.com/v1/artists/04gDigrS5kc9YWfZHwBETP",
              id: "04gDigrS5kc9YWfZHwBETP",
              name: "Maroon 5",
              type: "artist",
              uri: "spotify:artist:04gDigrS5kc9YWfZHwBETP",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/2Auw0pTT6EcQdvHNimhLQI",
          },
          total_tracks: 12,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/04gDigrS5kc9YWfZHwBETP",
            },
            href: "https://api.spotify.com/v1/artists/04gDigrS5kc9YWfZHwBETP",
            id: "04gDigrS5kc9YWfZHwBETP",
            name: "Maroon 5",
            type: "artist",
            uri: "spotify:artist:04gDigrS5kc9YWfZHwBETP",
          },
        ],
        disc_number: 1,
        track_number: 5,
        duration_ms: 235493,
        external_ids: {
          isrc: "USUM71410340",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/2iuZJX9X9P0GKaE93xcPjk",
        },
        href: "https://api.spotify.com/v1/tracks/2iuZJX9X9P0GKaE93xcPjk",
        id: "2iuZJX9X9P0GKaE93xcPjk",
        name: "Sugar",
        uri: "spotify:track:2iuZJX9X9P0GKaE93xcPjk",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
    {
      added_at: "2026-07-05T18:48:56Z",
      added_by: {
        external_urls: {
          spotify: "https://open.spotify.com/user/1256004511",
        },
        href: "https://api.spotify.com/v1/users/1256004511",
        id: "1256004511",
        type: "user",
        uri: "spotify:user:1256004511",
      },
      is_local: false,
      primary_color: null,
      item: {
        is_playable: true,
        explicit: false,
        type: "track",
        episode: false,
        track: true,
        album: {
          is_playable: true,
          type: "album",
          album_type: "album",
          href: "https://api.spotify.com/v1/albums/3T4tUhGYeRNVUGevb0wThu",
          id: "3T4tUhGYeRNVUGevb0wThu",
          images: [
            {
              url: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
              width: 640,
              height: 640,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00001e02ba5db46f4b838ef6027e6f96",
              width: 300,
              height: 300,
            },
            {
              url: "https://i.scdn.co/image/ab67616d00004851ba5db46f4b838ef6027e6f96",
              width: 64,
              height: 64,
            },
          ],
          name: "÷ (Deluxe)",
          release_date: "2017-03-03",
          release_date_precision: "day",
          uri: "spotify:album:3T4tUhGYeRNVUGevb0wThu",
          artists: [
            {
              external_urls: {
                spotify:
                  "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
              },
              href: "https://api.spotify.com/v1/artists/6eUKZXaKkcviH0Ku9w2n3V",
              id: "6eUKZXaKkcviH0Ku9w2n3V",
              name: "Ed Sheeran",
              type: "artist",
              uri: "spotify:artist:6eUKZXaKkcviH0Ku9w2n3V",
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/album/3T4tUhGYeRNVUGevb0wThu",
          },
          total_tracks: 16,
        },
        artists: [
          {
            external_urls: {
              spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
            },
            href: "https://api.spotify.com/v1/artists/6eUKZXaKkcviH0Ku9w2n3V",
            id: "6eUKZXaKkcviH0Ku9w2n3V",
            name: "Ed Sheeran",
            type: "artist",
            uri: "spotify:artist:6eUKZXaKkcviH0Ku9w2n3V",
          },
        ],
        disc_number: 1,
        track_number: 5,
        duration_ms: 263400,
        external_ids: {
          isrc: "GBAHS1700024",
        },
        external_urls: {
          spotify: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v",
        },
        href: "https://api.spotify.com/v1/tracks/0tgVpDi06FyKpA1z0VMD4v",
        id: "0tgVpDi06FyKpA1z0VMD4v",
        name: "Perfect",
        uri: "spotify:track:0tgVpDi06FyKpA1z0VMD4v",
        is_local: false,
      },
      video_thumbnail: {
        url: null,
      },
    },
  ],
};

export const ALL_DEMO_TRACKS: SpotifyTrack[] = Object.values(
  DEMO_PLAYLIST_ITEMS,
)
  .flat()
  .map((entry) => entry.item)
  .filter((t): t is SpotifyTrack => t !== null);

// Distinct tracks, in first-seen order.
const UNIQUE_DEMO_TRACKS: SpotifyTrack[] = ALL_DEMO_TRACKS.filter(
  (t, i, arr) => arr.findIndex((x) => x.id === t.id) === i,
);

export const DEMO_TOP_TRACKS: SpotifyTrack[] = UNIQUE_DEMO_TRACKS.slice(0, 10);

// Reversed slice so "recent" doesn't just mirror "top".
export const DEMO_RECENT_TRACKS: SpotifyTrack[] = [...UNIQUE_DEMO_TRACKS]
  .reverse()
  .slice(0, 10);

// Distinct artists from those tracks. Their Spotify links are REAL. The
// track-artist objects are the "simplified" shape (no image/genre/popularity),
// so the thumbnail borrows album art and genres/popularity are left empty.
// Paste a real GET /me/top/artists response if you want true artist photos.
export const DEMO_TOP_ARTISTS: TopArtist[] = UNIQUE_DEMO_TRACKS.flatMap((t) =>
  t.artists.map((artist) => ({ artist, album: t.album })),
)
  .filter(
    (x, i, arr) => arr.findIndex((y) => y.artist.id === x.artist.id) === i,
  )
  .slice(0, 10)
  .map(
    ({ artist, album }): TopArtist => ({
      external_urls: artist.external_urls,
      genres: [],
      id: artist.id,
      images: album.images,
      name: artist.name,
      popularity: 0,
      type: "artist",
      uri: artist.uri,
    }),
  );

export const DEMO_FOLLOWING_COUNT = 8;
export const DEMO_PLAYLISTS_COUNT = DEMO_PLAYLISTS.length;
