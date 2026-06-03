import { createActor } from "@/backend";
import type {
  AdmissionsInfo,
  Facility,
  Leader,
  Program,
  SchoolEvent,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useSchoolInfo() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["schoolInfo"],
    queryFn: async () => {
      if (!actor) return "";
      const info = await actor.getSchoolInfo();
      return info.name;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSchoolName() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["schoolName"],
    queryFn: async () => {
      if (!actor) return "H&H Associate";
      const info = await actor.getSchoolInfo();
      return info.name;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSchoolTagline() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["tagline"],
    queryFn: async () => {
      if (!actor) return "Nurturing Young Minds, Building Bright Futures";
      const info = await actor.getSchoolInfo();
      return info.tagline;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLeadership() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Leader[]>({
    queryKey: ["leadership"],
    queryFn: async () => {
      if (!actor) return [];
      const officers = await actor.getLeadership();
      return officers.map((o, i) => ({
        id: String(i + 1),
        name: o.name,
        role: i === 0 ? ("chairman" as const) : ("principal" as const),
        title: o.title,
        bio: o.message,
        imageInitials: o.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        since: "2020",
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePrograms() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Program[]>({
    queryKey: ["programs"],
    queryFn: async () => {
      if (!actor) return [];
      const programs = await actor.getPrograms();
      return programs.map((p, i) => ({
        id: String(i + 1),
        name: p.class,
        gradeRange: p.class,
        ageRange: p.ageGroup,
        description: p.description,
        subjects: p.subjects,
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useContactInfo() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["contactInfo"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSchoolInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFacilities() {
  return useQuery<Facility[]>({
    queryKey: ["facilities"],
    queryFn: async () => [
      {
        id: "1",
        name: "Smart Classrooms",
        description:
          "Digital learning equipped classrooms with interactive boards and multimedia resources.",
        icon: "Monitor",
      },
      {
        id: "2",
        name: "Science Lab",
        description:
          "Well-equipped laboratory for hands-on science experiments and discovery.",
        icon: "FlaskConical",
      },
      {
        id: "3",
        name: "Library",
        description:
          "Extensive collection of books, periodicals, and digital reading resources.",
        icon: "BookOpen",
      },
      {
        id: "4",
        name: "Playground",
        description:
          "Safe and spacious outdoor play area for sports and physical activities.",
        icon: "Trophy",
      },
      {
        id: "5",
        name: "Computer Lab",
        description:
          "Modern computer lab with internet access and educational software.",
        icon: "Laptop",
      },
      {
        id: "6",
        name: "Music Room",
        description:
          "Dedicated space for music education, instruments, and practice.",
        icon: "Music",
      },
    ],
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useEvents() {
  return useQuery<SchoolEvent[]>({
    queryKey: ["events"],
    queryFn: async () => [
      {
        id: "1",
        title: "Annual Day Celebration",
        date: "2025-12-15",
        description:
          "A grand celebration of student achievements and cultural performances.",
        category: "annual",
      },
      {
        id: "2",
        title: "Science Fair",
        date: "2025-11-20",
        description:
          "Students showcase innovative science projects and experiments.",
        category: "academic",
      },
      {
        id: "3",
        title: "Sports Day",
        date: "2025-10-10",
        description:
          "Inter-house athletic competitions and team sports events.",
        category: "sports",
      },
      {
        id: "4",
        title: "Art Exhibition",
        date: "2025-09-25",
        description:
          "Display of student artwork, crafts, and creative projects.",
        category: "cultural",
      },
    ],
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useAdmissions() {
  return useQuery<AdmissionsInfo>({
    queryKey: ["admissions"],
    queryFn: async () => ({
      session: "2025-2026",
      eligibility: "Children aged 3 to 11 years for Nursery through Class 5.",
      process:
        "Submit application form, attend interaction session, receive admission confirmation.",
      documents: [
        "Birth Certificate",
        "Passport-size Photographs",
        "Previous School Records (if any)",
        "Address Proof",
        "Immunization Record",
      ],
      contactPhone: "+91 11-47514434",
      contactEmail: "H&HBA@RediffMail.com",
      deadline: "March 31, 2025",
    }),
    staleTime: Number.POSITIVE_INFINITY,
  });
}
