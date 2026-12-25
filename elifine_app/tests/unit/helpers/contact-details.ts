import { faker } from "@faker-js/faker";
import type { ContactDetails } from "~/utils/contact";

export function randomContactDetails(): ContactDetails {
  return { email: faker.internet.email(), schedulerUrl: faker.internet.url() };
}
