import { ProductWithCategory } from "@/app/types/catalog";
import { formatPrice, getPromotionInfo } from "@/utils/formatPrice";
import { imagesSeparated } from "@/utils/imagesSeparated";
import { ChartArea, Instagram, MessageCircle, Sparkles } from "lucide-react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Link from "next/link";

interface ProductCardProps {
    product: ProductWithCategory;
    showSizes?: boolean;
    classExtra?: string;
}

export default function ProductCard ({ product, showSizes, classExtra }: ProductCardProps) {

    if(!product.imageUrl) return null;
    const images = imagesSeparated(product.imageUrl)
    const { hasPromotion, promotionalPrice, discountPercentage } = getPromotionInfo(
        product.price,
        product.pricePromotional
    );
    const message = `Olá! Vi o produto ${product.name} no catálogo e gostaria de saber mais!`
    const whatsappLink = `https://wa.me/+556184940710?text=${encodeURIComponent(message)}`

    return (
        <div className={`${classExtra} relative`}>
            <div className="aspect-square overflow-hidden">
                <Link
                    href={`/catalogo/${product.id}`}
                    rel="noopener noreferrer"
                >
                    <Swiper
                    className="h-full rounded-lg"
                    spaceBetween={50}
                    slidesPerView={1}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}
                    speed={1000}
                    loop={true}
                    navigation={true}
                    modules={[Navigation, Autoplay]}
                    >
                    {images.map((img) => (
                        <SwiperSlide key={img}>
                        <Image
                            src={img}
                            alt={product.name}
                            width={400}
                            height={600}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        </SwiperSlide>
                    ))}
                    </Swiper>
                </Link>
            </div>
            <div className="py-4 px-2">
                <span className="font-body text-[10px] tracking-widest uppercase bg-primary rounded-3xl text-dark px-2 py-1 absolute top-2 z-10 shadow-sm left-2">
                    {product.category.name}
                </span>
               
                <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                    {hasPromotion && promotionalPrice !== null ? (
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-body text-sm line-through text-muted-foreground/70">
                                {formatPrice(product.price)}
                            </span>
                            <span className="font-body text-lg font-bold text-foreground">
                                {formatPrice(promotionalPrice)}
                            </span>
                            <span className="font-body text-[12px] font-bold bg-primary text-foreground border border-primary px-2 py-0.5 rounded-full">
                                -{discountPercentage}%
                            </span>
                        </div>
                    ) : (
                        <span className="font-body font-bold text-foreground">{formatPrice(product.price)}</span>
                    )}
                </div>
                <Link
                    href={`/catalogo/${product.id}`}
                    rel="noopener noreferrer"
                >
                    <h3 className="font-heading text-lg font-medium text-foreground mt-1 hover:text-primary transition-all  font-secondary fs-2">{product.name}</h3>
                </Link>

                {/* {showSizes && (
                    <div className="flex gap-2 mt-2 justify-start">
                        {product.sizes && product.sizes.length > 0 && product.sizes.map((size, i) => (
                            <span key={i} className="font-body text-xs uppercase text-white bg-gray-400/40 px-2 py-1 font-semibold rounded-full">
                                {size}
                            </span>
                        ))}
                    </div>
                )} */}
                
                <div className="flex items-center justify-between mt-2">
                    <Link
                        href={`/catalogo/${product.id}`}
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-body tracking-wider uppercase text-(--primary-dark) hover:opacity-80  transition-opacity"
                    >
                        Ver Produto
                    </Link>
                    <Link
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-x-1.5 text-xs  bg-primary p-2 px-3 text-dark rounded-full  uppercase hover:opacity-80 transition-opacity"
                    >
                        <MessageCircle size={18} />
                        Pedir
                    </Link>
                </div>
            </div>
        </div>
    )
}