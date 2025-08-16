import { FaMusic, FaMask, FaBuilding, FaMicrophone } from "react-icons/fa";
import { IconType } from "react-icons";

export interface Category {
  id: string;
  name: string;
  Icon: IconType | null;
}

export interface Event {
  id: number;
  title: string;
  category: string;
  date: string;
  location: string;
  image: string;
  price: string;
  remainingTickets?: number;
}

export interface Testimonial {
  id: number;
  name: string;
  event: string;
  image: string;
  comment: string;
  rating: number;
}

export const categories: Category[] = [
  { id: "all", name: "All Events", Icon: null },
  { id: "concert", name: "Concerts", Icon: FaMusic },
  { id: "garba", name: "Garba", Icon: FaMask },
  { id: "corporate", name: "Corporate", Icon: FaBuilding },
  { id: "standup", name: "Stand-up", Icon: FaMicrophone },
];

export const carouselEvents: Event[] = [
  {
    id: 1,
    title: "Summer Music Festival 2024",
    category: "concert",
    date: "June 15, 2024",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200",
    price: "$50",
    location: "Central Park",
  },
  {
    id: 2,
    title: "Navratri Garba Night",
    category: "garba",
    date: "October 10, 2024",
    image: "https://images.unsplash.com/photo-1601124362107-886b1da3d010?w=1200",
    price: "$30",
    location: "Cultural Center",
  },
  {
    id: 3,
    title: "Corporate Tech Summit",
    category: "corporate",
    date: "July 20, 2024",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
    price: "$199",
    location: "Convention Center",
  },
];

export const highDemandEvents: Event[] = [
  {
    id: 1,
    title: "Stand-up Comedy Night",
    date: "May 25, 2024",
    category: "standup",
    location: "Comedy Club, Downtown",
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800",
    price: "$30",
    remainingTickets: 20,
  },
  {
    id: 2,
    title: "Rock Concert Live",
    date: "June 5, 2024",
    category: "concert",
    location: "City Arena",
    image: "https://images.unsplash.com/photo-1501612780327-45045538702b?w=800",
    price: "$45",
    remainingTickets: 15,
  },
  {
    id: 3,
    title: "Tech Conference 2024",
    date: "July 15, 2024",
    category: "corporate",
    location: "Convention Center",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800",
    price: "$199",
    remainingTickets: 50,
  },
];

export const allEvents: Event[] = [
  {
    id: 1,
    title: "Rock & Roll Night",
    category: "concert",
    date: "June 20, 2024",
    location: "Music Arena",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
    price: "$40",
  },
  {
    id: 2,
    title: "Traditional Garba Night",
    category: "garba",
    date: "October 15, 2024",
    location: "Cultural Center",
    image: "https://images.unsplash.com/photo-1601124362107-886b1da3d010?w=800",
    price: "$25",
  },
  {
    id: 3,
    title: "Annual Business Summit",
    category: "corporate",
    date: "July 10, 2024",
    location: "Convention Center",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800",
    price: "$299",
  },
  {
    id: 4,
    title: "Comedy Club Night",
    category: "standup",
    date: "May 30, 2024",
    location: "Laugh Factory",
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800",
    price: "$35",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    event: "Summer Music Festival 2023",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    comment: "The best music festival I've ever attended! Amazing organization and incredible performances.",
    rating: 5,
  },
  {
    id: 2,
    name: "Raj Patel",
    event: "Navratri Celebration",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    comment: "Authentic Garba experience with great music and wonderful crowd. Can't wait for next year!",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Chen",
    event: "Tech Summit 2023",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    comment: "Excellent networking opportunities and insightful presentations. Well organized event!",
    rating: 4,
  },
  {
    id: 4,
    name: "Emily Davis",
    event: "Comedy Night Special",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    comment: "Laughed so hard my cheeks hurt! The comedians were absolutely hilarious.",
    rating: 5,
  },
]; 