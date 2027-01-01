export interface VideoSource {
  webm?: string;
  mp4: string;
}

export interface FilmClip {
  poster: string;
  sources: {
    desktop: VideoSource;
    mobile?: VideoSource;
  };
}

export const filmClips = {
  hero: {
    poster: "/media/hero/vessel-poster.jpg",
    sources: {
      desktop: {
        webm: "/media/hero/vessel.webm",
        mp4: "/media/hero/vessel.mp4",
      },
      mobile: {
        webm: "/media/hero/vessel-mobile.webm",
        mp4: "/media/hero/vessel-mobile.mp4",
      },
    },
  },
  bokeh: {
    poster: "/media/film/bokeh-poster.jpg",
    sources: {
      desktop: {
        webm: "/media/film/bokeh.webm",
        mp4: "/media/film/bokeh.mp4",
      },
      mobile: {
        webm: "/media/film/bokeh-mobile.webm",
        mp4: "/media/film/bokeh-mobile.mp4",
      },
    },
  },
} satisfies Record<string, FilmClip>;

export type FilmClipName = keyof typeof filmClips;

export const introPhotoCredit = {
  title: "Moody night alley with lanterns in Kyoto, Japan",
  author: "Julien",
  source: "Pexels",
  url: "https://www.pexels.com/photo/moody-night-alley-with-lanterns-in-kyoto-japan-36684634/",
};

export const footageLicenseLinks = [
  {
    label: "Coverr",
    href: "https://coverr.co/license",
  },
  {
    label: "Mixkit",
    href: "https://mixkit.co/license/",
  },
  {
    label: "Pexels",
    href: "https://www.pexels.com/license/",
  },
];
