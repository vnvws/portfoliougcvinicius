export interface InvestmentItem {
  label: string;
  price: string;
  amount: number;
  videos?: number;
}

export const investmentGroups = [
  {
    id: "one-time", title: "Contrate 1 vez",
    items: [
      { label: "1 VÍDEO", price: "R$357", amount: 357, videos: 1 },
      { label: "2 VÍDEOS", price: "R$600", amount: 600, videos: 2 },
      { label: "3 VÍDEOS", price: "R$800", amount: 800, videos: 3 },
      { label: "4 VÍDEOS", price: "R$960", amount: 960, videos: 4 },
      { label: "8 VÍDEOS", price: "R$1.920", amount: 1920, videos: 8 },
      { label: "10 VÍDEOS", price: "R$2.400", amount: 2400, videos: 10 },
      { label: "12 VÍDEOS", price: "R$2.850", amount: 2850, videos: 12 },
    ],
  },
  {
    id: "recurring", title: "Com recorrência", note: "(Mínimo 3 meses)",
    items: [
      { label: "4 VÍDEOS", price: "R$880", amount: 880, videos: 4 },
      { label: "6 VÍDEOS", price: "R$1.320", amount: 1320, videos: 6 },
      { label: "8 VÍDEOS", price: "R$1.680", amount: 1680, videos: 8 },
      { label: "10 VÍDEOS", price: "R$2.000", amount: 2000, videos: 10 },
      { label: "15 VÍDEOS", price: "R$3.000", amount: 3000, videos: 15 },
      { label: "20 VÍDEOS", price: "R$4.000", amount: 4000, videos: 20 },
    ],
  },
  {
    id: "additional", title: "Adicionais",
    items: [
      { label: "TESTE AB", price: "R$70", amount: 70 },
      { label: "3 FOTOS", price: "R$100", amount: 100 },
      { label: "+90 DIAS ADS", price: "R$100", amount: 100 },
      { label: "+ COLAB", price: "R$100", amount: 100 },
      { label: "3 STORIES", price: "R$230", amount: 230 },
      { label: "3 STORIES UGC", price: "R$180", amount: 180 },
      { label: "REPOST TIKTOK", price: "R$100", amount: 100 },
    ],
  },
] satisfies { id: string; title: string; note?: string; items: InvestmentItem[] }[];

export function perVideoPrice(item: InvestmentItem): string | null {
  if (!item.videos || item.videos <= 0) return null;
  const value = item.amount / item.videos;
  return `R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 })}/vídeo`;
}