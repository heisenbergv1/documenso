import { stripe } from '@documenso/lib/server-only/stripe';

export type GetTeamInvoicesOptions = {
  teamId: number;
};

export const getTeamInvoices = async ({ teamId }: GetTeamInvoicesOptions) => {
  return await stripe.invoices.search({
    query: `metadata["teamId"]:"${teamId}"`,
    limit: 100,
  });
};
