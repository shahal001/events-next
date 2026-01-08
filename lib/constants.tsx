export interface EventItem {
  id: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
  image: string;
  category: string;
  description: string;
}

export const events: EventItem[] = [
  {
    id: "1",
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "09:00 AM",
    image: "/images/event1.png",
    category: "Conference",
    description:
      "The premier gathering for React enthusiasts in the US, focusing on the latest in the ecosystem.",
  },
  {
    id: "2",
    title: "AWS re:Invent 2025",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV, USA",
    date: "2025-12-02",
    time: "08:30 AM",
    image: "/images/event2.png",
    category: "Conference",
    description:
      "The biggest cloud computing event of the year featuring deep dives into AI and infrastructure.",
  },
  {
    id: "3",
    title: "Global AI Hackathon 2026",
    slug: "global-ai-hackathon-2026",
    location: "Austin, TX, USA",
    date: "2026-01-15",
    time: "10:00 AM",
    image: "/images/event3.png",
    category: "Hackathon",
    description:
      "Build the future of Generative AI in this 48-hour intensive coding competition.",
  },
  {
    id: "4",
    title: "Vue Amsterdam 2026",
    slug: "vue-amsterdam-2026",
    location: "Amsterdam, Netherlands",
    date: "2026-02-12",
    time: "09:00 AM",
    image: "/images/event4.png",
    category: "Conference",
    description:
      "Join the largest Vue.js conference in the world in a stunning theater venue.",
  },
  {
    id: "5",
    title: "Next.js Conf: London Edition",
    slug: "nextjs-conf-london-2026",
    location: "London, UK",
    date: "2026-03-20",
    time: "11:00 AM",
    image: "/images/event5.png",
    category: "Meetup",
    description:
      "Exploring Server Components and the future of full-stack web development.",
  },
  {
    id: "6",
    title: "EthDenver 2026",
    slug: "eth-denver-2026",
    location: "Denver, CO, USA",
    date: "2026-02-26",
    time: "09:00 AM",
    image: "/images/event6.png",
    category: "Hackathon",
    description:
      "The largest Web3 #BUIDLathon in the world for blockchain and crypto developers.",
  },
];
