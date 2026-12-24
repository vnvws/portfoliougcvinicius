import { describe, expect, test } from "bun:test";
import { niches } from "../components/site/niches";

const counts = {
  "grupos-de-promocao": 8, moda: 11, viagens: 4, "apps-e-servicos": 11,
  autocuidado: 10, automotivo: 4, tech: 8, "alimentos-e-bebidas": 7, youtube: 3,
};
const numberOrders = {
  autocuidado: ["06", "07", "08", "05", "01", "02", "03", "04", "09", "10"],
};
const additions = {
  moda: [["DOCT", "Calças cargo indispensáveis"], ["Drip Street", "Air Jordan 4"], ["Rainha", "O tênis perfeito para treinar"]],
  "apps-e-servicos": [["Appmax", "Seu celular virou maquininha"], ["Koin", "Pague com Pix parcelado"], ["Radegondes", "Estude para concursos com quem entende do assunto"]],
  autocuidado: [["B.URB", "Skincare feito para os homens"], ["Fator 5", "Body splash em gel"], ["Nero", "Sérum fácil para homens"], ["Parfum Brasil", "Kit de perfumes árabes"], ["Vyon", "Camuflagem capilar"], ["Vyon", "Chega de cobrir a sua calvície"]],
  "alimentos-e-bebidas": [["Campo Largo", "Vinhos para todos os gostos"], ["Nutrindo Vidas", "Marmitas fit"], ["Sam's Club", "Compre e ganhe"]],
};

describe("Portfolio hosted media", () => {
  test("all 66 videos have matching numbered CDN video and cover, without YouTube playback", () => {
    expect(niches.reduce((total, niche) => total + niche.videos.length, 0)).toBe(66);
    for (const niche of niches) {
      expect(niche.videos.length).toBe(counts[niche.id]);
      for (const [index, video] of niche.videos.entries()) {
        expect(video.youtubeUrl).toBeUndefined();
        expect(video.youtubeId).toBeUndefined();
        expect(video.src).toContain("/__l5e/assets-v1/");
        expect(video.poster).toContain("/__l5e/assets-v1/");
        const name = decodeURIComponent(video.src.split("/").pop());
        const cover = decodeURIComponent(video.poster.split("/").pop());
        expect(name).toMatch(/\.mp4$/);
        expect(cover).toBe(name.replace(/\.mp4$/, ".jpg"));
        expect(name.slice(0, 2)).toBe(numberOrders[niche.id]?.[index] ?? String(index + 1).padStart(2, "0"));
      }
    }
  });
  test("keeps My Dream Setup in Apps e Serviços with its original hosted media", () => {
    const niche = niches.find((item) => item.id === "apps-e-servicos");
    const video = niche?.videos.find((item) => item.title === "My Dream Setup");
    expect(video?.description).toBe("Site para montar seu setup virtualmente");
    expect(video?.src).toContain("/06-my-dream-setup-site-para-montar-seu-setup-virtualmente.mp4");
    expect(video?.poster).toContain("/06-my-dream-setup-site-para-montar-seu-setup-virtualmente.jpg");
  });
  test("the 15 supplied titles and descriptions remain matched after niche reordering", () => {
    for (const [id, expected] of Object.entries(additions)) {
      const niche = niches.find((item) => item.id === id);
      const actual = niche.videos.map(({ title, description }) => [title, description]);
      for (const item of expected) expect(actual).toContainEqual(item);
    }
  });
});
