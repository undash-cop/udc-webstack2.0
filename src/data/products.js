import catalog from './products.json' with { type: 'json' };

export const productStatuses = catalog.statuses;
export const products = catalog.products;
export const aiProducts = products.filter((product) => product.isAIPowered);
export const launchedProducts = products.filter((product) => product.status !== 'pre-launch');

/** Former product URLs mapped to the product that replaced them. */
export const legacyProductSlugs = Object.fromEntries(
  products.flatMap((product) => (product.legacySlugs || []).map((legacy) => [legacy, product.slug])),
);

/** Whether a live or beta product advertises a free plan or trial. */
export const hasFreeStart = (product) =>
  (product.status === 'live' || (product.status === 'pre-launch' && Boolean(product.link))) &&
  (/free/i.test(product.pricing) || product.faq.some((item) => /free|trial/i.test(`${item.question} ${item.answer}`)));

export const resolveProduct = (param) => {
  const slug = Object.hasOwn(legacyProductSlugs, param) ? legacyProductSlugs[param] : param;
  return products.find((product) => product.slug === slug);
};
