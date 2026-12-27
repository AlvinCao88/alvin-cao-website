import type { IconType } from "react-icons";
import { FaCamera, FaCube, FaFutbol, FaMusic } from "react-icons/fa";

export type Hobby = { name: string; text: string; icon: IconType; href?: string };

export const hobbies: Hobby[] = [
  { name: "Football", text: "Not the American kind. Barça fan.", icon: FaFutbol },
  { name: "Rubik's Cubes", text: "The spinning cube up top is no accident.", icon: FaCube },
  { name: "Photography", text: "Taking photos along the way.", icon: FaCamera, href: "/photos" },
  { name: "Music", text: "Usually playing in the background.", icon: FaMusic },
];
