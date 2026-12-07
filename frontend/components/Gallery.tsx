"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
} from "lucide-react";
import "./Gallery.css";

const photos = [
  {
    src: "/images/gallery/mjerenje-buke.jpg",
    title: "Mjerenje nivoa buke na otvorenom",
  },
  {
    src: "/images/gallery/mjerenje-vlaznosti.jpg",
    title: "Mjerenje vlažnosti vazduha",
  },
  {
    src: "/images/gallery/mjerenje-osvijetljenosti.jpg",
    title: "Mjerenje osvijetljenosti",
  },
  {
    src: "/images/gallery/ispitivanje-mikroklime.jpg",
    title: "Ispitivanje mikroklimatskih uslova",
  },
  {
    src: "/images/gallery/mjerenje-radionica.jpg",
    title: "Mjerenje buke u radnoj sredini",
  },
  {
    src: "/images/gallery/mjerenje-oprema1.jpg",
    title: "Mjerna i ispitna oprema",
  },
  {
    src: "/images/gallery/mjerenje-oprema2.jpg",
    title: "Mjerna i ispitna oprema",
  },
];

export function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);

  function moveGallery(direction: number) {
    const track = trackRef.current;

    if (!track) return;

    const card = track.querySelector<HTMLElement>(
      ".galleryCard"
    );

    if (!card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = card.offsetWidth + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction === 1 && track.scrollLeft >= maxScroll - 5) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && track.scrollLeft <= 5) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({
        left: direction * step,
        behavior: "smooth",
      });
    }
  }

  function scrollToPhoto(index: number) {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".galleryCard");

    if (!track || !card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    track.scrollTo({
      left: index * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  }

  function handleScroll() {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".galleryCard");

    if (!track || !card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    setActiveIndex(
      Math.round(track.scrollLeft / (card.offsetWidth + gap))
    );
  }

  function openPhoto(index: number) {
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  }

  function changePhoto(direction: number) {
    setSelectedIndex(
      (current) =>
        (current + direction + photos.length) % photos.length
    );
  }

  return (
    <section className="gallerySection">
      <div className="galleryContainer">

        <div className="galleryHeading">
          <p className="galleryLabel">
            NAŠ RAD U PRAKSI
          </p>

          <h2>Terenska mjerenja i ispitivanja</h2>

          <p className="galleryDescription">
            Primjenom odgovarajuće mjerne i ispitne
            opreme vršimo ispitivanja u različitim
            radnim i životnim sredinama.
          </p>
        </div>

        <div className="gallerySlider">

          <button
            type="button"
            className="galleryArrow galleryArrowLeft"
            onClick={() => moveGallery(-1)}
            aria-label="Prethodna fotografija"
          >
            <ChevronLeft size={26} />
          </button>

          <div
            className="galleryTrack"
            ref={trackRef}
            onScroll={handleScroll}
          >
            {photos.map((photo, index) => (
              <article
                        className={`galleryCard ${
                            index === activeIndex + 1
                            ? "galleryCardActive"
                            : ""
                        }`}
                        key={photo.src}
                        >
                <button
                  type="button"
                  className="galleryImage"
                  onClick={() => openPhoto(index)}
                  aria-label={`Uvećaj: ${photo.title}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    unoptimized
                    className="galleryPhoto"
                  />

                  <span className="galleryZoom">
                    <Maximize2 size={20} />
                  </span>
                </button>

                <div className="galleryCaption">
                  {photo.title}
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="galleryArrow galleryArrowRight"
            onClick={() => moveGallery(1)}
            aria-label="Sljedeća fotografija"
          >
            <ChevronRight size={26} />
          </button>

        </div>

        <div className="galleryDots">
          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo.src}
              className={`galleryDot ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => scrollToPhoto(index)}
              aria-label={`Prikaži fotografiju ${index + 1}`}
              aria-current={activeIndex === index}
            />
          ))}
        </div>

      </div>

      <dialog
        ref={dialogRef}
        className="galleryModal"
        aria-label="Uvećana fotografija"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") changePhoto(-1);
          if (event.key === "ArrowRight") changePhoto(1);
        }}
      >
        <div className="galleryModalContent">

          <button
            type="button"
            className="galleryModalClose"
            onClick={() => dialogRef.current?.close()}
            aria-label="Zatvori fotografiju"
          >
            <X size={26} />
          </button>

          <button
            type="button"
            className="galleryModalPrev"
            onClick={() => changePhoto(-1)}
            aria-label="Prethodna fotografija"
          >
            <ChevronLeft size={30} />
          </button>

          <div className="galleryModalImage">
            <Image
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].title}
              fill
              sizes="90vw"
              style={{ objectFit: "contain" }}
            />
          </div>

          <button
            type="button"
            className="galleryModalNext"
            onClick={() => changePhoto(1)}
            aria-label="Sljedeća fotografija"
          >
            <ChevronRight size={30} />
          </button>

          <p className="galleryModalCaption">
            {photos[selectedIndex].title}
            <span>
              {selectedIndex + 1} / {photos.length}
            </span>
          </p>

        </div>
      </dialog>
    </section>
  );
}