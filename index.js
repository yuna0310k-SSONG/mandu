const img = document.querySelector(".img");
const img2 = document.querySelector(".img2");
const span1 = document.querySelector(".span1");
const span2 = document.querySelector(".span2");

// const mobile = document.querySelector("#mobile");

const keyframes = [
  { opacity: 0, transform: "translateY(30px)" },
  { opacity: 1, transform: "translateY(0px)" },
];
const option = {
  duration: 1000,
  fill: "forwards",
};

const ob = new IntersectionObserver(
  (entries, me) => {
    entries.forEach((v) => {
      if (v.isIntersecting) {
        v.target.animate(keyframes, option);
        me.unobserve(v.target);
      }
    });
  },
  {
    root: null,
    rootMargin: "0px 0px -30% 0px",
  }
);

ob.observe(img);
ob.observe(img2);
ob.observe(span1);
ob.observe(img2);
