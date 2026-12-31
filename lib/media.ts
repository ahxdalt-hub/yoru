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
  clouds: {
    poster: "/media/film/clouds-poster.jpg",
    sources: {
      desktop: {
        webm: "/media/film/clouds.webm",
        mp4: "/media/film/clouds.mp4",
      },
      mobile: {
        webm: "/media/film/clouds-mobile.webm",
        mp4: "/media/film/clouds-mobile.mp4",
      },
    },
  },
  rain: {
    poster: "/media/film/rain-poster.jpg",
    sources: {
      desktop: {
        webm: "/media/film/rain.webm",
        mp4: "/media/film/rain.mp4",
      },
      mobile: {
        webm: "/media/film/rain-mobile.webm",
        mp4: "/media/film/rain-mobile.mp4",
      },
    },
  },
  tokyo: {
    poster: "/media/film/tokyo-poster.jpg",
    sources: {
      desktop: {
        webm: "/media/film/tokyo.webm",
        mp4: "/media/film/tokyo.mp4",
      },
      mobile: {
        webm: "/media/film/tokyo-mobile.webm",
        mp4: "/media/film/tokyo-mobile.mp4",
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

export interface MediaCredit {
  src: string;
  title: string;
  source: string;
  url: string;
}

export const mediaCredits: MediaCredit[] = [
  {
    src: "/media/hero/vessel.mp4",
    title: "The Vessel sky view",
    source: "Coverr",
    url: "https://coverr.co/videos/the-vessel-sky-view-aeoa1lvin5",
  },
  {
    src: "/media/film/tokyo.mp4",
    title: "Quiet Tokyo street at night",
    source: "Mixkit",
    url: "https://mixkit.co/free-stock-video/quiet-tokyo-street-at-night-4451/",
  },
  {
    src: "/media/film/clouds.mp4",
    title: "Clouds behind an apartment building",
    source: "Mixkit",
    url: "https://mixkit.co/free-stock-video/clouds-behind-an-apartment-building-254/",
  },
  {
    src: "/media/film/rain.mp4",
    title: "Window on a rainy day",
    source: "Mixkit",
    url: "https://mixkit.co/free-stock-video/window-on-a-rainy-day-2846/",
  },
  {
    src: "/media/film/bokeh.mp4",
    title: "Blurred abstract cars lights at night with bokeh effect",
    source: "Mixkit",
    url: "https://mixkit.co/free-stock-video/blurred-abstract-cars-lights-at-night-with-bokeh-effect-30/",
  },
  {
    src: "/media/hero/facade.jpg",
    title: "Grayscale Photography of Concrete Building",
    source: "Pexels",
    url: "https://www.pexels.com/photo/grayscale-photography-of-concrete-building-3318582/",
  },
  {
    src: "/media/hero/detail.jpg",
    title: "Monochrome Architectural Building in Bristol",
    source: "Pexels",
    url: "https://www.pexels.com/photo/monochrome-architectural-building-in-bristol-41885557/",
  },
  {
    src: "/media/work/caelmont.jpg",
    title: "Modern Minimalist Architectural Design in Black and White",
    source: "Pexels",
    url: "https://www.pexels.com/photo/modern-minimalist-architectural-design-in-black-and-white-34154499/",
  },
  {
    src: "/media/work/clientflow.jpg",
    title: "Dark Office Workspace with Laptop and Notebook",
    source: "Pexels",
    url: "https://www.pexels.com/photo/dark-office-workspace-with-laptop-and-notebook-38041122/",
  },
  {
    src: "/media/work/prosventa.jpg",
    title: "Modern Minimalist Architecture in Black and White",
    source: "Pexels",
    url: "https://www.pexels.com/photo/modern-minimalist-architecture-in-black-and-white-34147672/",
  },
  {
    src: "/media/work/fovea.jpg",
    title: "Minimalist Black and White Urban Architecture",
    source: "Pexels",
    url: "https://www.pexels.com/photo/minimalist-black-and-white-urban-architecture-35064054/",
  },
  {
    src: "/media/editorial/curve.jpg",
    title: "Minimalist Black and White Concrete Architecture",
    source: "Pexels",
    url: "https://www.pexels.com/photo/minimalist-black-and-white-concrete-architecture-33422515/",
  },
  {
    src: "/media/editorial/stone.jpg",
    title: "Grayscale Photo of Concrete Building",
    source: "Pexels",
    url: "https://www.pexels.com/photo/grayscale-photo-of-concrete-building-157811/",
  },
  {
    src: "/media/editorial/grain.jpg",
    title: "Black and White Abstract Texture",
    source: "Pexels",
    url: "https://www.pexels.com/photo/black-and-white-abstract-texture-6577000/",
  },
  {
    src: "/media/editorial/particles.jpg",
    title: "Black and White Abstract Texture",
    source: "Pexels",
    url: "https://www.pexels.com/photo/black-and-white-abstract-texture-4050262/",
  },
  {
    src: "/media/editorial/night.jpg",
    title: "Night Scene in Tokyo's Vibrant Streets",
    source: "Pexels",
    url: "https://www.pexels.com/photo/night-scene-in-tokyo-s-vibrant-streets-29326301/",
  },
  {
    src: "/media/editorial/lamp.jpg",
    title: "Cozy Workspace with Laptop and Lamp at Night",
    source: "Pexels",
    url: "https://www.pexels.com/photo/cozy-workspace-with-laptop-and-lamp-at-night-30149858/",
  },
];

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

export const abibasMediaNote =
  "ABIBAS prototype imagery — licensed stock styled for the original prototype.";

export const projectPreviewNote =
  "Project previews are live captures of each project's website.";
