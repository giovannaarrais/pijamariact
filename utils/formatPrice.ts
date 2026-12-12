export const formatPrice = (price: number | string) => {
    const value = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(value) || price == null) {
        return null;
    }

    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
};

export function getPromotionInfo(
    price: number | string,
    pricePromotional?: number | string | null
) {
    const regular = typeof price === "string" ? parseFloat(price) : price;
    const promotional =
        pricePromotional == null || pricePromotional === ""
            ? NaN
            : typeof pricePromotional === "string"
              ? parseFloat(pricePromotional)
              : pricePromotional;

    const hasPromotion =
        Number.isFinite(regular) &&
        regular > 0 &&
        Number.isFinite(promotional) &&
        promotional > 0 &&
        promotional < regular;

    const discountPercentage = hasPromotion
        ? Math.round(((regular - promotional) / regular) * 100)
        : 0;

    return {
        hasPromotion,
        regularPrice: regular,
        promotionalPrice: hasPromotion ? promotional : null,
        discountPercentage,
    };
}
