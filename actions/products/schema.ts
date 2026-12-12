import { z } from "zod";

export const productSizeSchema = z.enum(["PP", "P", "M", "G", "GG"]);

const optionalPromotionalPriceSchema = z.preprocess(
    (value) => {
        if (value === "" || value === null || value === undefined) {
            return null;
        }
        if (typeof value === "number" && Number.isNaN(value)) {
            return null;
        }
        return value;
    },
    z.coerce
        .number()
        .positive("Informe um preco promocional maior que zero")
        .nullable()
);

const productBaseSchema = z.object({
    name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
    description: z.string().max(800, "Descricao deve ter no maximo 800 caracteres").optional(),
    price: z.coerce.number().positive("Informe um preco maior que zero"),
    pricePromotional: optionalPromotionalPriceSchema.default(null),
    categoryId: z.uuid("Selecione uma categoria valida"),
    imageUrl: z
        .string()
        .url("Informe uma URL valida")
        .or(z.literal(""))
        .optional(),
    sizes: z.array(productSizeSchema).min(1, "Selecione pelo menos um tamanho"),
    active: z.boolean(),
    stock: z.boolean().default(true),
    restock: z.boolean().default(true),
    emphasis: z.boolean().default(false), // destaque
});

function validatePromotionalPrice(
    data: { price: number; pricePromotional?: number | null },
    ctx: z.RefinementCtx
) {
    if (data.pricePromotional !== null && data.pricePromotional !== undefined && data.pricePromotional >= data.price) {
        ctx.addIssue({
            code: "custom",
            path: ["pricePromotional"],
            message: "Preco promocional deve ser menor que o valor normal",
        });
    }
}

export const productFormSchema = productBaseSchema.superRefine(validatePromotionalPrice);

export const productUpdateSchema = productBaseSchema
    .extend({
        id: z.uuid("Produto invalido"),
    })
    .superRefine(validatePromotionalPrice);

export type ProductFormInput = z.input<typeof productFormSchema>;
export type ProductFormSchema = z.infer<typeof productFormSchema>;
export type ProductUpdateSchema = z.infer<typeof productUpdateSchema>;
