import { element, load, save, showDate } from "./helpers.js";

const KEY = "bandsite-comments";
const form = document.querySelector("#comment-form");
const list = document.querySelector("#comments");
let comments = load(KEY);

const update = (next) => {
  comments = next;
  save(KEY, comments);
  show();
};

const show = () => {
  list.replaceChildren(
    ...comments.map((comment) => {
      const remove = element("button", { className: "quiet" }, "Delete");
      remove.onclick = () =>
        update(comments.filter((other) => other !== comment));
      return element(
        "li",
        {},
        element("img", { src: "images/avatar.webp", alt: "", width: 56, height: 56 }),
        element(
          "div",
          {},
          element("h3", {}, comment.name),
          element("p", { className: "note" }, showDate(comment.time)),
          element("p", {}, comment.text),
          remove
        )
      );
    })
  );
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const text = form.elements.comment.value.trim();
  if (!name || !text) return;
  update([{ name, text, time: Date.now() }, ...comments]);
  form.elements.comment.value = "";
});

show();
