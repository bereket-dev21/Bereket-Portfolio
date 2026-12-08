
(() => {
    "use strict";

    const photo = document.querySelector(".profile-photo");

    if (!photo) {
        console.warn("Profile photo not found!");
        return;
    }

    let animationFrame;

    photo.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;

        const rect = photo.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 30;
        const rotateX = (0.5 - y) * 30;

        cancelAnimationFrame(animationFrame);

        animationFrame = requestAnimationFrame(() => {
            photo.style.transform =
                `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.06, 1.06, 1.06)`;

            photo.style.setProperty("--mouse-x", `${x * 100}%`);
            photo.style.setProperty("--mouse-y", `${y * 100}%`);
        });
    });

    photo.addEventListener("pointerleave", () => {
        cancelAnimationFrame(animationFrame);

        photo.style.transform =
            "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

        photo.style.setProperty("--mouse-x", "50%");
        photo.style.setProperty("--mouse-y", "50%");
    });

    console.log("Professional 3D Photo Motion Loaded!");
})();
