"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import HeroImageCard from "./Cards/HeroImageCard";
import Autoplay from "embla-carousel-autoplay";
const Hero = () => {
  return (
    <div className="h-140 w-full">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000,
          }),
        ]}
      >
        <CarouselContent>
          <CarouselItem>
            <HeroImageCard imagesrc="/HeroCarousel/image1.webp" />
          </CarouselItem>
          <CarouselItem>
            <HeroImageCard imagesrc="/HeroCarousel/image2.jpeg" />
          </CarouselItem>
          <CarouselItem>
            <HeroImageCard imagesrc="/HeroCarousel/image3.webp" />
          </CarouselItem>
          <CarouselItem>
            <HeroImageCard imagesrc="/HeroCarousel/image4.jpeg" />
          </CarouselItem>
          <CarouselItem>
            <HeroImageCard imagesrc="/HeroCarousel/image6.webp" />
          </CarouselItem>
        </CarouselContent>
        {/* <CarouselPrevious />
        <CarouselNext /> */}
      </Carousel>
    </div>
  );
};
export default Hero;
