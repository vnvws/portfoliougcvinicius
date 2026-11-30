import { Reveal } from "./Reveal";
import { VideoCardVertical } from "./VideoCardVertical";
import { VideoCardHorizontal } from "./VideoCardHorizontal";
import type { Niche } from "./niches";

export function NicheSection({ niche, index }: { niche: Niche; index: number }) {
  const isHorizontal = niche.layout === "horizontal";
  
  return (
    <div className="relative">
      <div
        className="editorial-video-grid grid grid-cols-4 gap-x-6 gap-y-10 px-12"
      >
        {niche.videos.map((video, i) => (
          <Reveal key={`${niche.id}-${i}-${video.src || video.youtubeId}`} delay={i * 50}>
            {isHorizontal ? (
              <VideoCardHorizontal {...video} altText={`Vídeo UGC de ${niche.title} por Vinícius Araújo`} />
            ) : (
              <VideoCardVertical {...video} altText={`Vídeo UGC de ${niche.title} por Vinícius Araújo`} />
            )}
          </Reveal>
        ))}
      </div>
    </div>
  );
}