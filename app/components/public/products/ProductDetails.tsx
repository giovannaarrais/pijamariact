'use client'

import { ProductWithCategory } from "@/app/types/catalog";
import { formatPrice, getPromotionInfo } from "@/utils/formatPrice";
import { imagesSeparated } from "@/utils/imagesSeparated";
import { motion } from "framer-motion";
import {
    CheckCircle,
    ChevronRight,
    Clock,
    CreditCard,
    FileText,
    MessageCircle,
    Package,
    ShieldCheck,
    Shirt,
    ShoppingBag,
    ShoppingBagIcon,
    Sparkles,
    Truck,
    XCircle,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/free-mode";
import Link from "next/link";

interface ProductDetailsProps {
    product: ProductWithCategory;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
    const images = imagesSeparated(product.imageUrl);
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const { hasPromotion, promotionalPrice, discountPercentage } = getPromotionInfo(
        product.price,
        product.pricePromotional
    );

    const productUrl = `https://pijamariact.vercel.app/catalogo/${product.id}`;

    const price = hasPromotion && promotionalPrice
    ? formatPrice(promotionalPrice)
    : formatPrice(product.price);

    const message = `Olá, PijamariaCT!
Tenho interesse no produto: 
*${product.name}*

Informações:
• Valor: ${price}
• Link: ${productUrl}

Gostaria de mais informações sobre tamanhos e formas de pagamento.`;
    // 984940710
    const whatsappLink = `https://wa.me/+5561995610437?text=${encodeURIComponent(message)}`;

    const sizeOrder = ["PP", "P", "M", "G", "GG"];
    const sortedSizes = [...product.sizes].sort(
        (a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b)
    );

    return (
        <div className="">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* ───── Galeria de imagens (thumbnails à esquerda no desktop) ───── */}
                <motion.div
                    className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3.5 items-start"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Thumbnails */}
                    {images.length > 1 && (
                        <Swiper
                            modules={[FreeMode, Thumbs]}
                            onSwiper={setThumbsSwiper}
                            spaceBetween={10}
                            slidesPerView={Math.min(images.length, 4)}
                            freeMode
                            watchSlidesProgress
                            className="w-full sm:w-20 md:w-24 shrink-0 sm:max-h-[520px] sm:overflow-y-auto sm:[&_.swiper-wrapper]:!flex-col sm:[&_.swiper-wrapper]:gap-3 sm:[&_.swiper-wrapper]:!transform-none sm:[&_.swiper-slide]:!w-full sm:[&_.swiper-slide]:!mr-0"
                        >
                            {images.map((img, i) => (
                                <SwiperSlide key={i}>
                                    <div
                                        className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 bg-card transition-all duration-300 ${
                                            activeIndex === i
                                                ? "border-primary shadow-sm opacity-100 ring-2 ring-primary/25"
                                                : "border-border opacity-65 hover:opacity-95 hover:border-primary/50"
                                        }`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`Miniatura ${i + 1}`}
                                            fill
                                            className="object-cover"
                                            sizes="100px"
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )}

                    {/* Imagem principal */}
                    <div className="relative w-full flex-1 aspect-square sm:aspect-[4/5] rounded-2xl overflow-hidden bg-card border border-border shadow-md">
                        {images.length > 0 ? (
                            <Swiper
                                modules={[Navigation, Thumbs]}
                                navigation
                                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                                loop={images.length > 1}
                                speed={600}
                                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                                className="h-full w-full"
                            >
                                {images.map((img, i) => (
                                    <SwiperSlide key={i}>
                                        <Image
                                            src={img}
                                            alt={`${product.name} - imagem ${i + 1}`}
                                            fill
                                            className="object-cover"
                                            priority={i === 0}
                                            sizes="(max-width: 1024px) 100vw, 45vw"
                                        />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        ) : (
                            <div className="flex items-center justify-center h-full bg-muted">
                                <Package size={64} className="text-muted-foreground opacity-40" />
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* ───── Informações do produto ───── */}
                <motion.div
                    className="lg:col-span-6 flex flex-col gap-5"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    {/* Categoria + status */}
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 text-xs font-body tracking-widest uppercase bg-primary/20 text-foreground border border-primary/35 px-3.5 py-1.5 rounded-full font-semibold">
                                <Shirt size={13} className="text-foreground" />
                                {product.category.name}
                            </span>
                        </div>

                        {product.active && product.stock ? (
                            <Link href={whatsappLink} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-foreground bg-primary border px-3.5 py-1.5 rounded-full shadow-2xs">
                                <ShoppingBagIcon size={15} />
                                Realizar pedido
                            </Link>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-body font-medium text-destructive bg-destructive/10 border border-destructive/30 px-3.5 py-1.5 rounded-full">
                                <XCircle size={13} />
                                {!product.stock ? "Sem estoque" : "Indisponível"}
                            </span>
                        )}
                    </div>

                    {/* Nome */}
                    <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground leading-tight">
                        {product.name}
                    </h1>

                    {/* Preço */}
                    <div className="flex flex-col gap-2">
                        {hasPromotion && promotionalPrice !== null ? (
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2.5 flex-wrap">
                                    <span className="text-lg sm:text-xl line-through text-muted-foreground/70">
                                        {formatPrice(product.price)}
                                    </span>
                                    <span className="font-body text-xs font-bold bg-primary/25 text-foreground border border-primary/40 px-2.5 py-0.5 rounded-full">
                                        -{discountPercentage}%
                                    </span>
                                </div>
                                <span className="text-4xl sm:text-5xl text-primary font-bold tracking-tight">
                                    {formatPrice(promotionalPrice)}
                                </span>
                            </div>
                        ) : (
                            <span className="text-4xl sm:text-5xl text-primary font-bold tracking-tight">
                                {formatPrice(product.price)}
                            </span>
                        )}
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-body text-muted-foreground">
                            <MessageCircle size={15} className="text-primary shrink-0" />
                            Atendimento personalizado via WhatsApp
                        </span>
                    </div>

                    {/* Aviso de reposição */}
                    {!product.stock && product.restock && (
                        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-secondary bg-secondary/60 px-4 py-2 text-xs sm:text-sm font-body font-medium text-secondary-foreground">
                            <Clock size={15} />
                            Em breve reposição
                        </div>
                    )}

                    {/* Divisor */}
                    <hr className="border-border" />

                    {/* Descrição */}
                    {product.description && (
                        <div className="space-y-2.5">
                            <div className="flex items-center gap-2.5">
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary/25 text-foreground">
                                    <FileText size={14} />
                                </span>
                                <p className="font-body text-sm font-semibold text-foreground">
                                    Descrição
                                </p>
                            </div>
                            <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed">
                                {product.description}
                            </p>
                        </div>
                    )}

                    {/* Tamanhos */}
                    {sortedSizes.length > 0 && (
                        <div className="space-y-3 pt-1">
                            <p className="font-body text-sm font-semibold text-foreground flex items-center gap-2">
                                <Shirt size={16} className="text-primary" />
                                Tamanhos disponíveis
                            </p>
                            <div className="flex flex-wrap gap-2.5">
                                {sortedSizes.map((size) => (
                                    <span
                                        key={size}
                                        className="font-body text-sm font-semibold uppercase min-w-12 text-center px-5 py-2 rounded-full bg-card text-foreground border border-primary/45 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-200 cursor-default shadow-2xs"
                                    >
                                        {size}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* CTA WhatsApp */}
                    <div className="pt-2 space-y-4">
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-3 bg-primary text-primary-foreground font-body text-md font-semibold tracking-wider px-8 py-4 rounded-full hover:opacity-90 active:scale-[0.99] transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            <ShoppingBag size={18} />
                            Realizar pedido
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
