import Image from "next/image";
import img1 from "../../assets/images/img1.jpg";
import taylorSwift from "../../assets/images/taylor-swift.png";
import keanuReeves from "../../assets/images/keanu-reeves.jpg";
import zendaya from "../../assets/images/zendaya.jpg";
import cristianoRonaldo from "../../assets/images/cristiano-ronaldo.jpg";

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
                src={img1}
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
            src={img1}
            alt="img1"
            width={800}
            height={534}
          />

          <Image
            src={taylorSwift}
            alt="Taylor Swift"
            width={200}
            height={260}
          />

          <Image
            src={keanuReeves}
            alt="Keanu Reeves"
            width={200}
            height={260}
          />

          <Image
            src={zendaya}
            alt="Zendaya"
            width={200}
            height={260}
          />

          <Image
            src={cristianoRonaldo}
            alt="Cristiano Ronaldo"
            width={200}
            height={260}
          />
        </div>
    );
}
