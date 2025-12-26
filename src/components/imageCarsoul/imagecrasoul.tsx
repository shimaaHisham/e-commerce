"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

export default function ImageCarsoul({
  imageSrc,
  title,
}: {
  imageSrc: string[];
  title: string;
}) {
  return (
    <>
      <Carousel
        opts={{
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 1600,
          }),
        ]}
      >
        <CarouselContent>
          {imageSrc.map((image, index) => (
            <CarouselItem key={index}>
              <Image
                src={image}
                className="rounded-2xl object-contain mx-auto"
                alt={title}
                width={250}
                height={250}

              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </>
  );
}
