export interface EventData {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  whatToExpect: string[];
  ctaText: string;
}

export const mockEvents: Record<string, EventData> = {
  "har-ghar-dhyan": {
    id: "har-ghar-dhyan",
    title: "Har Ghar Dhyan",
    description: "A complimentary guided meditation session by Dr. Neelam Parwani. This weekly event brings the community together for collective healing and inner peace.",
    date: "Every Sunday",
    time: "7:00 AM - 8:00 AM",
    whatToExpect: [
      "Guided meditation for 30-40 minutes",
      "Energy healing and chakra balancing",
      "Group sharing and reflection",
      "Simple breathing exercises for daily practice",
    ],
    ctaText: "Join Event",
  },
  "listening-ear": {
    id: "listening-ear",
    title: "Listening Ear (Suno - Sunao)",
    description: "A supportive sharing circle where you can speak freely and be heard without judgment. A safe space for emotional expression and community connection.",
    date: "Every Wednesday",
    time: "6:00 PM - 7:30 PM",
    whatToExpect: [
      "Confidential, judgment-free environment",
      "Opportunity to share or simply listen",
      "Facilitated by trained wellness guides",
      "Small group setting for comfort",
    ],
    ctaText: "Register Interest",
  },
};

export interface DiscussionReply {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
}

export interface Discussion {
  id: string;
  title: string;
  question: string;
  date: string;
  replies: DiscussionReply[];
}

export const mockDiscussions: Record<string, Discussion> = {
  "daily-wellness": {
    id: "daily-wellness",
    title: "Daily Wellness Discussion",
    question: "How do you nurture your inner peace in daily life?",
    date: "Today",
    replies: [
      {
        id: "r1",
        author: "Priya",
        text: "I start each morning with 10 minutes of silent meditation before checking my phone. It really sets a calm tone for the day.",
        timeAgo: "2 hours ago",
      },
      {
        id: "r2",
        author: "Arjun",
        text: "Walking in nature helps me the most. Even a short walk in the park during lunch break makes a difference.",
        timeAgo: "3 hours ago",
      },
      {
        id: "r3",
        author: "Meera",
        text: "Gratitude journaling before bed. Writing three things I'm grateful for helps me sleep peacefully.",
        timeAgo: "5 hours ago",
      },
      {
        id: "r4",
        author: "Vikram",
        text: "Deep breathing whenever I feel stressed. Just 5 slow breaths can completely shift my state.",
        timeAgo: "6 hours ago",
      },
      {
        id: "r5",
        author: "Ananya",
        text: "Limiting news and social media consumption. Being mindful about what I let into my mental space.",
        timeAgo: "8 hours ago",
      },
    ],
  },
};
