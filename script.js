if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (entry.target.id === "testimonials") {
          document.querySelectorAll(".testimonial-one, .testimonial-two, .testimonial-three")
            .forEach((card, i) => setTimeout(() => card.classList.add("visible"), i * 300));
        }
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  ["about", "possibilities", "testimonials"].forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}
