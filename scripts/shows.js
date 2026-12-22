import { element, load, save, showDate } from "./helpers.js";

// Month (1 to 12) and day. Each show moves on to next year once it has passed,
// so the list never runs out.
const SHOWS = [
  { venue: "Ronald Lane", month: 12, day: 17 },
  { venue: "Pier 3 East", month: 7, day: 18 },
  { venue: "View Lounge", month: 7, day: 22 },
  { venue: "Hyatt Agency", month: 8, day: 12 },
  { venue: "Moscow Center", month: 9, day: 5 },
  { venue: "Pres Club", month: 8, day: 11 },
];
const CITY = "San Francisco, CA";
const KEY = "bandsite-going";

const today = new Date();
today.setHours(0, 0, 0, 0);
const nextDate = ({ month, day }) => {
  const date = new Date(today.getFullYear(), month - 1, day);
  if (date < today) date.setFullYear(date.getFullYear() + 1);
  return date;
};

let going = load(KEY);
document.querySelector("#shows").append(
  ...SHOWS.map((show) => ({ ...show, date: nextDate(show) }))
    .sort((a, b) => a.date - b.date)
    .map(({ venue, date }) => {
      const button = element("button", { type: "button" });
      const update = () => {
        const chosen = going.includes(venue);
        button.textContent = chosen ? "Going" : "I'd go";
        button.setAttribute("aria-pressed", chosen);
        button.setAttribute("aria-label", `${button.textContent}: ${venue}`);
      };
      button.onclick = () => {
        going = going.includes(venue)
          ? going.filter((name) => name !== venue)
          : [...going, venue];
        save(KEY, going);
        update();
      };
      update();
      return element(
        "li",
        {},
        element("p", {}, showDate(date)),
        element("h2", {}, venue),
        element("p", { className: "note" }, CITY),
        button
      );
    })
);
