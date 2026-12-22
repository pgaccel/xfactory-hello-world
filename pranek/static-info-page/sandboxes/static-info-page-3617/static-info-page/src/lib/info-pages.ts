export type InfoSection = { title: string; body: string };

export type InfoPage = {
  id: string;
  title: string;
  heading?: string;
  intro: string;
  sections: InfoSection[];
};

// Fixed informational content. Replace the placeholder wording here.
export const infoPages: InfoPage[] = [
  {
    id: "about",
    title: "About",
    heading: "About this site",
    intro: "A short introduction goes here. This is placeholder content until the real wording is provided.",
    sections: [
      { title: "About this page", body: "Placeholder text. Replace with the real description of this page." },
      { title: "Key details", body: "Placeholder text. Replace with the key facts you want to show." },
      { title: "Contact", body: "Placeholder text. Replace with the contact or owner information." },
    ],
  },
  {
    id: "guide",
    title: "Guide",
    heading: "How to use this site",
    intro: "Placeholder introduction for the guide page.",
    sections: [
      { title: "Getting started", body: "Placeholder text. Replace with the first steps." },
      { title: "Good to know", body: "Placeholder text. Replace with useful notes." },
    ],
  },
  {
    id: "policies",
    title: "Policies",
    heading: "Site policies",
    intro: "Placeholder introduction for the policies page.",
    sections: [
      { title: "Scope", body: "Placeholder text. Replace with what these policies cover." },
      { title: "Questions", body: "Placeholder text. Replace with where to ask questions." },
    ],
  },
];
