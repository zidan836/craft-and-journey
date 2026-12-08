import profilePhoto from "@/assets/zaidan-profile.png.asset.json";
import rumahTahfidzImage from "@/assets/rumah-tahfidz-mafaza.jpg.asset.json";
import pohonKebaikanImage from "@/assets/pohon-kebaikan.png.asset.json";
import bantuKitaImage from "@/assets/bantukita.png.asset.json";

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  demoUrl?: string;
  repositoryUrl?: string;
};

export type PortfolioCertificate = {
  title: string;
  organization: string;
  date: string;
  image: string;
  imageAlt: string;
};

export const profile = {
  displayName: "ZAIDAN",
  fullName: "Zaidan Abdurrahman",
  role: "Student & Aspiring Web Developer",
  location: "Indonesia",
  interest: "Website Development",
  passion: "Learning New Skills",
  photoUrl: profilePhoto.url,
  email: "dannganteng216@gmail.com",
  github: "https://github.com/zidan836",
  instagram: "https://www.instagram.com/zdann_ta/",
  about:
    "I enjoy creating websites and learning new skills. I'm passionate about technology, creativity, and exploring new things in web development. I believe every project is an opportunity to learn, improve, and grow.",
  aboutLong:
    "I'm a student who enjoys creating websites and learning new skills. I love exploring technology, experimenting with new ideas, and improving my abilities in web development.\n\nI'm still on my learning journey, and I believe that every small project helps me become a better developer.",
};

export const journey = [
  {
    number: "01",
    title: "Curiosity sparked",
    description: "Started exploring web development and the ideas behind the web.",
  },
  {
    number: "02",
    title: "Finding the foundations",
    description: "Learning about website design and frontend development.",
  },
  {
    number: "03",
    title: "Learning by building",
    description: "Creating personal and practice projects to explore new ideas.",
  },
  {
    number: "04",
    title: "Always exploring",
    description: "Continuing to discover new technologies and ways to improve.",
  },
];

// Add only technologies Zaidan confirms using or learning.
export const skillGroups: { category: string; items: string[] }[] = [
  { category: "Frontend development", items: [] },
  { category: "Tools & design", items: [] },
];

export const projects: PortfolioProject[] = [
  {
    title: "Rumah Tahfidz Mafaza",
    category: "Web Development",
    description:
      "An educational website designed to introduce Rumah Tahfidz Mafaza, showcase its learning programs, highlight its advantages, and provide easy access to contact and registration information.",
    image: rumahTahfidzImage.url,
    imageAlt: "Rumah Tahfidz Mafaza website homepage",
    technologies: [],
  },
  {
    title: "Pohon Kebaikan",
    category: "Web Development",
    description:
      "An interactive digital garden platform that encourages people to spread kindness. Users can plant virtual acts of kindness and watch their contributions grow into a meaningful digital tree.",
    image: pohonKebaikanImage.url,
    imageAlt: "Pohon Kebaikan digital garden website homepage",
    technologies: [],
  },
  {
    title: "BantuKita",
    category: "Web Development",
    description:
      "A social assistance platform designed to connect people in need with available support. It provides a simple way for users to find assistance and submit requests for help.",
    image: bantuKitaImage.url,
    imageAlt: "BantuKita social assistance website homepage",
    technologies: [],
  },
];

// Add real certificates here; dates and organizations are never inferred.
export const certificates: PortfolioCertificate[] = [];
