const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (typeof Element.prototype.animate === "function") {
  for (const item of document.querySelectorAll(".faq__item")) {
    const summary = item.querySelector("summary");
    const answer = item.querySelector(".faq__answer");
    let animation = null;
    let targetOpen = false;

    summary.addEventListener("click", (event) => {
      event.preventDefault();

      const shouldOpen = animation ? !targetOpen : !item.open;
      const startHeight = item.open ? answer.getBoundingClientRect().height : 0;
      animation?.cancel();

      if (prefersReducedMotion.matches) {
        animation = null;
        item.open = shouldOpen;
        return;
      }

      // The answer needs to stay visible until the closing animation finishes.
      item.open = true;
      targetOpen = shouldOpen;
      const endHeight = shouldOpen ? answer.scrollHeight : 0;
      const nextAnimation = answer.animate(
        [
          { height: `${startHeight}px`, overflow: "hidden" },
          { height: `${endHeight}px`, overflow: "hidden" },
        ],
        { duration: 240, easing: "ease", fill: "both" },
      );
      animation = nextAnimation;

      nextAnimation.onfinish = () => {
        if (animation !== nextAnimation) return;

        item.open = shouldOpen;
        animation = null;
        nextAnimation.cancel();
      };
    });
  }
}
