import type { IconType } from "react-icons";
import { FaCamera, FaCube, FaFutbol, FaGamepad, FaMusic } from "react-icons/fa";

export type Hobby = { name: string; text: string; icon: IconType; href?: string };

export const hobbies: Hobby[] = [
  { name: "Football", text: "Not the American kind. Barça fan.", icon: FaFutbol },
  { name: "Rubik's Cubes", text: "This one works. Give it a scramble.", icon: FaCube },
  { name: "League of Legends", text: "Strictly casual.", icon: FaGamepad },
  { name: "Photography", text: "Usually the one holding the camera.", icon: FaCamera, href: "/photos" },
  { name: "Music", text: "Usually playing in the background.", icon: FaMusic },
];
