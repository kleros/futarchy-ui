import { redirect } from "next/navigation";

import {
  findExperimentByParentMarket,
  parentMarketAddresses,
} from "@/consts/parentMarketRoutes";

interface MarketRedirectProps {
  params: { parentMarket: string };
}

export const generateStaticParams = () =>
  parentMarketAddresses.map((parentMarket) => ({ parentMarket }));

/**
 * Sends `/markets/<parent market address>` to the app serving that round, so a
 * link carrying only the on-chain address (a block explorer, Seer) resolves.
 * Any other address is a session on the foresight app.
 */
export default function MarketRedirect({ params }: MarketRedirectProps) {
  const experiment = findExperimentByParentMarket(params.parentMarket);
  redirect(
    experiment?.url ??
      `https://foresight.kleros.io/market/${encodeURIComponent(params.parentMarket)}`,
  );
}
