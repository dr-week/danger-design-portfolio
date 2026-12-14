export interface InstagramPost {
  id: string;
  src: string;
  caption: string;
  aspect: "4:5" | "1:1";
  href: string;
}

export const CULTURE_POSTS: InstagramPost[] = [
  {
    id: "danger-01",
    src: "/images/culture/danger-01.webp",
    caption: "Danger Labs — Brand Identity & Visual System",
    aspect: "4:5",
    href: "https://www.instagram.com/danger.labs/",
  },
  {
    id: "danger-02",
    src: "/images/culture/danger-02.webp",
    caption: "DANGER01 Series — Brutalist Editorial Cut",
    aspect: "1:1",
    href: "https://www.instagram.com/danger.labs/",
  },
  {
    id: "danger-03",
    src: "/images/culture/danger-03.webp",
    caption: "Client Creative — Packaging & Print Direction",
    aspect: "4:5",
    href: "https://www.instagram.com/danger.labs/",
  },
];

export const SPATIAL_POSTS: InstagramPost[] = [
  {
    id: "hyperdrive-01",
    src: "/images/spatial/hyperdrive-01.webp",
    caption: "Maruti Omni — Akira Nakai RBW 3D Mod",
    aspect: "4:5",
    href: "https://www.instagram.com/hyperdrive_studio/",
  },
  {
    id: "hyperdrive-02",
    src: "/images/spatial/hyperdrive-02.webp",
    caption: "Brutalist Concrete — Volumetric Lighting Study",
    aspect: "1:1",
    href: "https://www.instagram.com/hyperdrive_studio/",
  },
  {
    id: "hyperdrive-03",
    src: "/images/spatial/hyperdrive-03.webp",
    caption: "Ice Bottles — Procedural 3D Simulation",
    aspect: "4:5",
    href: "https://www.instagram.com/hyperdrive_studio/",
  },
];
