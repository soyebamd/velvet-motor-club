import type { ReactNode } from "react";

export type PageIntroProps = {
  tagline?: string;
  title?: ReactNode;
  desc?: string;
};

export type CarCardProps = {
  id: number;
  slug: string;
  name: string;
  year: number;
  make: string; // Fix: string, not number
  model: string;
  category: string;
  price: number;
  currency: string;
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  specifications: {
    // Add your specification fields here
  };
  story: {
    // Add your story fields here
  };
};

export type CardGridProps = {
  filter: string;
  isBlog: boolean;
  showPost: number;
  title: string;

  tag: string;
  type: string;
  goLean: boolean;
};
