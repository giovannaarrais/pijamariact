import HeroTitleSubpage from "@/app/components/public/HeroTitleSubpage";
import { AlertEmptyData } from "@/app/components/admin/alertEmptyData";
import { findProductById } from "@/data/products/get";
import { Shirt } from "lucide-react";
import Container from "@/app/components/public/Container";
import ProductDetails from "@/app/components/public/products/ProductDetails";
import type { Metadata } from "next";
import { getProductById } from "@/services/products";

interface ProductDetailsPageProps {
    params: Promise<{ id: string }>;
}


export async function generateMetadata(
  { params }: { params: { id: string } }
): Promise<Metadata> {

  const product = await getProductById(params.id);

  if (!product) {
    return {
      title: "Produto não encontrado",
    };
  }

  const firstImage = product.imageUrl
    ? product.imageUrl.split(",")[0].trim()
    : "";

  return {
    title: product.name,
    description: product.description ?? "",

    openGraph: {
      title: product.name,
      description: product.description ?? "",
      url: `https://pijamariact.vercel.app/catalogo/${product.id}`,
      images: [
        {
          url: firstImage,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description ?? "",
      images: [firstImage],
    },
  };
}

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
    const { id } = await params;
    const product = await findProductById(id);

    if (!product) {
        return (
            <section>
                <HeroTitleSubpage title="Catálogo" desc="Confira nossos produtos" buttonBack />
                <Container>
                    <AlertEmptyData
                        title="Produto não encontrado"
                        description="Tente voltar ao catálogo e selecionar outro produto."
                        icon={<Shirt size={50} />}
                    />
                </Container>
            </section>
        );
    }

    return (
        <section>
            <HeroTitleSubpage
                title={product.name}
                desc={product.category.name}
                buttonBack
            />
            <Container>
                <ProductDetails product={product} />
            </Container>
        </section>
    );
}
