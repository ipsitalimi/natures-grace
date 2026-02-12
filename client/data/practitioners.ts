import { ImageSourcePropType } from "react-native";
import { Colors } from "@/constants/theme";

import drNeelamPhoto from "../../assets/images/dr-neelam-parwani.png";

export interface Practitioner {
  id: string;
  name: string;
  category: string;
  photo: string;
  localPhoto?: ImageSourcePropType;
  bio: string;
  experience: string;
  certifications: string[];
  rating: number;
  reviewCount: number;
  pricePerSession: number;
  availability: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  practitioners: Practitioner[];
}

const healingsPractitioners: Practitioner[] = [
  {
    id: "h1",
    name: "Dr. Neelam Parwani",
    category: "Healings",
    photo: "",
    localPhoto: drNeelamPhoto,
    bio: "Reiki Grand Master and TEDx Speaker with over 20 years of experience in energy healing and spiritual transformation.",
    experience: "20+ years in Reiki and Energy Healing",
    certifications: ["Reiki Grand Master", "Certified Pranic Healer", "TEDx Speaker"],
    rating: 4.9,
    reviewCount: 342,
    pricePerSession: 2500,
    availability: "Mon-Sat",
  },
  {
    id: "h2",
    name: "Ananya Sharma",
    category: "Healings",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
    bio: "Chakra healing specialist focused on restoring balance and inner peace through ancient techniques.",
    experience: "12 years in Chakra Healing",
    certifications: ["Certified Chakra Healer", "Yoga Alliance Certified"],
    rating: 4.8,
    reviewCount: 189,
    pricePerSession: 1800,
    availability: "Tue-Sun",
  },
  {
    id: "h3",
    name: "Vikram Mehta",
    category: "Healings",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    bio: "Crystal healing practitioner combining traditional wisdom with modern wellness approaches.",
    experience: "8 years in Crystal Therapy",
    certifications: ["Crystal Healing Practitioner", "Meditation Teacher"],
    rating: 4.7,
    reviewCount: 156,
    pricePerSession: 1500,
    availability: "Wed-Mon",
  },
  {
    id: "h4",
    name: "Priya Desai",
    category: "Healings",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
    bio: "Sound healing therapist using Tibetan bowls and gongs to promote deep relaxation and healing.",
    experience: "10 years in Sound Therapy",
    certifications: ["Sound Healing Certified", "Tibetan Bowl Master"],
    rating: 4.8,
    reviewCount: 203,
    pricePerSession: 2000,
    availability: "Mon-Fri",
  },
];

const counselingPractitioners: Practitioner[] = [
  {
    id: "c1",
    name: "Dr. Meera Kapoor",
    category: "Counseling",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
    bio: "Licensed clinical psychologist specializing in anxiety, depression, and life transitions with a gentle, supportive approach.",
    experience: "15 years in Clinical Psychology",
    certifications: ["PhD Psychology", "Licensed Clinical Psychologist", "CBT Certified"],
    rating: 4.9,
    reviewCount: 412,
    pricePerSession: 3000,
    availability: "Mon-Sat",
  },
  {
    id: "c2",
    name: "Arjun Nair",
    category: "Counseling",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    bio: "Relationship counselor helping individuals and couples build healthier connections and communication.",
    experience: "11 years in Relationship Counseling",
    certifications: ["Certified Relationship Counselor", "EFT Practitioner"],
    rating: 4.7,
    reviewCount: 178,
    pricePerSession: 2200,
    availability: "Tue-Sun",
  },
  {
    id: "c3",
    name: "Shalini Gupta",
    category: "Counseling",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    bio: "Grief and loss counselor providing compassionate support during difficult life transitions.",
    experience: "9 years in Grief Counseling",
    certifications: ["Grief Counseling Certified", "Trauma-Informed Care"],
    rating: 4.8,
    reviewCount: 145,
    pricePerSession: 1800,
    availability: "Mon-Fri",
  },
];

const therapiesPractitioners: Practitioner[] = [
  {
    id: "t1",
    name: "Dr. Rajesh Iyer",
    category: "Therapies",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
    bio: "Naturopathy physician focusing on holistic wellness through natural remedies and lifestyle modifications.",
    experience: "18 years in Naturopathy",
    certifications: ["BNYS Degree", "Certified Naturopath", "Ayurveda Specialist"],
    rating: 4.9,
    reviewCount: 289,
    pricePerSession: 2800,
    availability: "Mon-Sat",
  },
  {
    id: "t2",
    name: "Kavitha Raman",
    category: "Therapies",
    photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=200&h=200&fit=crop&crop=face",
    bio: "Aromatherapy expert using essential oils and plant essences for physical and emotional healing.",
    experience: "7 years in Aromatherapy",
    certifications: ["Certified Aromatherapist", "Holistic Health Coach"],
    rating: 4.6,
    reviewCount: 134,
    pricePerSession: 1400,
    availability: "Wed-Mon",
  },
  {
    id: "t3",
    name: "Suresh Menon",
    category: "Therapies",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
    bio: "Acupressure therapist trained in ancient Chinese healing techniques for pain relief and wellness.",
    experience: "14 years in Acupressure",
    certifications: ["Traditional Chinese Medicine", "Acupressure Master"],
    rating: 4.8,
    reviewCount: 267,
    pricePerSession: 1600,
    availability: "Tue-Sat",
  },
  {
    id: "t4",
    name: "Lakshmi Pillai",
    category: "Therapies",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
    bio: "Ayurvedic consultant offering personalized wellness plans based on body constitution and imbalances.",
    experience: "12 years in Ayurveda",
    certifications: ["BAMS Degree", "Panchakarma Specialist"],
    rating: 4.7,
    reviewCount: 198,
    pricePerSession: 2200,
    availability: "Mon-Fri",
  },
];

const spiritualGuidancePractitioners: Practitioner[] = [
  {
    id: "s1",
    name: "Mystic Anand",
    category: "Spiritual Guidance",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    bio: "Intuitive tarot reader and spiritual guide helping seekers find clarity and direction in life.",
    experience: "16 years in Tarot and Intuitive Reading",
    certifications: ["Certified Tarot Master", "Intuitive Counselor"],
    rating: 4.9,
    reviewCount: 456,
    pricePerSession: 2000,
    availability: "Daily",
  },
  {
    id: "s2",
    name: "Shanti Devi",
    category: "Spiritual Guidance",
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face",
    bio: "Astrology and numerology expert providing insights into life patterns and cosmic guidance.",
    experience: "22 years in Vedic Astrology",
    certifications: ["Jyotish Acharya", "Numerology Expert"],
    rating: 4.8,
    reviewCount: 378,
    pricePerSession: 2500,
    availability: "Mon-Sat",
  },
  {
    id: "s3",
    name: "Guru Prakash",
    category: "Spiritual Guidance",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    bio: "Meditation master and spiritual mentor guiding practitioners on their inner journey of self-discovery.",
    experience: "25 years in Meditation Teaching",
    certifications: ["Meditation Master", "Spiritual Life Coach"],
    rating: 4.9,
    reviewCount: 523,
    pricePerSession: 1800,
    availability: "Tue-Sun",
  },
];

const financialGuidancePractitioners: Practitioner[] = [
  {
    id: "f1",
    name: "Arun Krishnan",
    category: "Financial Guidance",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face",
    bio: "Certified financial planner helping individuals achieve financial peace through mindful money management and long-term planning.",
    experience: "15 years in Financial Planning",
    certifications: ["Certified Financial Planner (CFP)", "Chartered Wealth Manager"],
    rating: 4.9,
    reviewCount: 287,
    pricePerSession: 3500,
    availability: "Mon-Sat",
  },
  {
    id: "f2",
    name: "Divya Sharma",
    category: "Financial Guidance",
    photo: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=200&h=200&fit=crop&crop=face",
    bio: "Financial wellness coach specializing in helping people overcome money anxiety and build healthy financial habits.",
    experience: "10 years in Financial Coaching",
    certifications: ["Accredited Financial Counselor", "Money Mindset Coach"],
    rating: 4.8,
    reviewCount: 198,
    pricePerSession: 2500,
    availability: "Tue-Sun",
  },
  {
    id: "f3",
    name: "Rajan Verma",
    category: "Financial Guidance",
    photo: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&h=200&fit=crop&crop=face",
    bio: "Retirement planning specialist guiding individuals toward a secure and peaceful financial future.",
    experience: "18 years in Retirement Planning",
    certifications: ["Retirement Income Certified Professional", "SEBI Registered Advisor"],
    rating: 4.7,
    reviewCount: 234,
    pricePerSession: 3000,
    availability: "Mon-Fri",
  },
  {
    id: "f4",
    name: "Nisha Patel",
    category: "Financial Guidance",
    photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=face",
    bio: "Holistic financial advisor integrating life goals with financial planning for balanced prosperity.",
    experience: "12 years in Holistic Financial Planning",
    certifications: ["Certified Life Planner", "Financial Wellness Specialist"],
    rating: 4.8,
    reviewCount: 167,
    pricePerSession: 2800,
    availability: "Wed-Mon",
  },
];

export const categories: Category[] = [
  {
    id: "healings",
    name: "Healings",
    description: "Experience the gentle power of energy healing. Our practitioners use Reiki, Chakra balancing, and crystal therapy to restore harmony to your mind, body, and spirit.",
    practitioners: healingsPractitioners,
  },
  {
    id: "counseling",
    name: "Counseling",
    description: "Find a safe space to share your thoughts and feelings. Our compassionate counselors provide emotional support and guidance through life's challenges.",
    practitioners: counselingPractitioners,
  },
  {
    id: "therapies",
    name: "Therapies",
    description: "Discover holistic treatments that nurture your whole being. From naturopathy to aromatherapy, our therapists offer natural paths to wellness.",
    practitioners: therapiesPractitioners,
  },
  {
    id: "spiritual-guidance",
    name: "Spiritual Guidance",
    description: "Seek wisdom and clarity on your spiritual path. Our guides offer intuitive readings, astrology, and meditation guidance to illuminate your journey.",
    practitioners: spiritualGuidancePractitioners,
  },
  {
    id: "financial-guidance",
    name: "Financial Guidance",
    description: "Find peace in your financial journey. Our advisors offer mindful money management, planning guidance, and support to help you build a secure future.",
    practitioners: financialGuidancePractitioners,
  },
];

export function getCategoryById(categoryId: string): Category | undefined {
  return categories.find((cat) => cat.id === categoryId);
}

export function getPractitionerById(practitionerId: string): Practitioner | undefined {
  for (const category of categories) {
    const practitioner = category.practitioners.find((p) => p.id === practitionerId);
    if (practitioner) return practitioner;
  }
  return undefined;
}

export function getAllPractitioners(): Practitioner[] {
  return categories.flatMap((cat) => cat.practitioners);
}
