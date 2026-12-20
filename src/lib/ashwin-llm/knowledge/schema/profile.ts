import type { Fact, LinkRef } from "./common";

export interface ProfileKnowledge {
  id: "profile";
  name: Fact<string>;
  nickname: Fact<string>;
  publicRole: Fact<string>;
  location: Fact<string>;
  timezone: Fact<string>;
  status: Fact<string>;
  tagline: Fact<string>;
  bio: Fact<string[]>;
  contact: {
    email: Fact<string>;
    phone: Fact<string>;
    responseTime: Fact<string>;
  };
  links: LinkRef[];
  availability: Fact<string>;
  services: Fact<string[]>;
}
