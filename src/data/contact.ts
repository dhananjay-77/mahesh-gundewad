import { pair } from "./shared";
// Leave unconfirmed fields blank.
export const contact: Record<string, ReturnType<typeof pair>> = {
  address: pair(),
  phone: pair(),
  email: pair(),
  hours: pair(),
  correspondence: pair(),
};
export const map = "";
