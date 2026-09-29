/**
 * ProductStage: hero product stage. The studio render (concept) on a soft lime glow inside an instrument frame.
 * Props: src (/media/products/<slug>.webp), title.
 */
import Frame from "@/components/ui/Frame";
import ProductImage from "@/components/ui/ProductImage";
import styles from "./productDetail.module.css";

export default function ProductStage({ src, title }) {
  return (
    <Frame label="FIG. 01 / CONCEPT RENDER" className={styles.stageFrame} id="stage">
      <div className={styles.stage}>
        <div className={styles.photo}>
          <ProductImage
            src={src}
            alt={`${title}, concept render`}
            width={1254}
            height={1254}
            priority
            blend={false}
            sizes="(min-width: 1000px) 560px, (min-width: 700px) 640px, 92vw"
            className={styles.photoImg}
          />
        </div>
      </div>
    </Frame>
  );
}
