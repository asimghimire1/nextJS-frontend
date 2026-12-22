import Image from "next/image";

export const instant = false;
export default async function Page({
    searchParams
}: {
    searchParams: Promise<{ num?: string, width?: string, height?: string }>;
}) {
    const { num, width, height } = await searchParams;

    const w = Number(width) || 200;
    const h = Number(height) || 200;

    const images = [];
    for (let i = 0; i < Number(num); i++) {
        images.push(
            <Image
                key={i}
                src="/img1.jpg"
                alt="img1"
                width={w}
                height={h}
                style={{ width: w, height: h }}
            />
        );
    }

    return (
        <div>
          {images}

          <Image
            src="/img1.jpg"
            alt="img1"
            width={800}
            height={534}
          />

          <Image
            src="/celebs/taylor-swift.png"
            alt="Taylor Swift"
            width={200}
            height={260}
          />

          <Image
            src="/celebs/keanu-reeves.jpg"
            alt="Keanu Reeves"
            width={200}
            height={260}
          />

          <Image
            src="/celebs/zendaya.jpg"
            alt="Zendaya"
            width={200}
            height={260}
          />

          <Image
            src="/celebs/cristiano-ronaldo.jpg"
            alt="Cristiano Ronaldo"
            width={200}
            height={260}
          />
        </div>
    );
}
