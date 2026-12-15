"use client";
import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Image from "next/image";

const SLIDES = [
  {
    src: "/hero-pizza-table.jpg",
    alt: "Freshly baked pizza with tomato and herbs on a wooden table",
    eyebrow: "Fresh from the oven",
    title: "Make tonight a pizza night",
    description: "Hot, golden crusts and generous toppings, made to share.",
  },
  {
    src: "/hero-pizza-sharing.jpg",
    alt: "A freshly baked pizza being shared at the table",
    eyebrow: "Made for sharing",
    title: "Good food brings everyone together",
    description: "Find a new favorite and enjoy it fresh from our kitchen.",
  },
  {
    src: "/hero-pizza-feast.jpg",
    alt: "Overhead view of a loaded pizza with colorful toppings",
    eyebrow: "Big flavor, every slice",
    title: "Your next favorite is waiting",
    description: "Explore the menu and order something delicious.",
  },
];

const Hero = () => {
  return (
    <Carousel
      autoPlay
      interval={6000}
      transitionTime={650}
      showStatus={false}
      showThumbs={false}
      infiniteLoop
      emulateTouch
      ariaLabel="Featured pizzas"
      className="custom-carousel"
    >
      {SLIDES.map((slide, index) => (
        <div
          className="relative h-[44vh] min-h-[280px] max-h-[560px] w-full overflow-hidden text-left sm:h-[48vh] sm:min-h-[320px] lg:h-[52vh] lg:max-h-[640px]"
          key={slide.src}
        >
          <Image
            fill
            priority={index === 0}
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
            src={slide.src}
            alt={slide.alt}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent" />
          <div className="absolute inset-0 flex items-end px-4 pb-12 sm:px-8 sm:pb-14 md:items-center md:px-12 md:pb-0 lg:px-24">
            <div className="max-w-2xl text-white">
              <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange-200 sm:mb-3 sm:text-xs sm:tracking-[0.3em]">
                {slide.eyebrow}
              </p>
              <h2 className="font-display text-3xl leading-tight tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">
                {slide.title}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 sm:mt-4 sm:text-base">
                {slide.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
};

export default Hero;
