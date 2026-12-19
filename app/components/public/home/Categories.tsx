'use client'

import { Category } from "@/app/types/catalog";
import { listActiveCategories } from "@/data/categories/get";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Pijamas", image: '/assets/product-pijama-1.jpg', description: "Conjuntos confortáveis para suas noites" },
  { name: "Lingerie", image: '/assets/product-lingerie-1.jpg', description: "Peças delicadas e sofisticadas" },
  { name: "Robes", image: '/assets/product-robe-1.jpg', description: "Elegância e conforto em cada detalhe" },
];

interface CategoriesProps {
  categories: Category[] | null;
}

const Categories = ({categories}: CategoriesProps) => {

  if(categories == null || categories.length <= 0 ) return;
  
  return (
    <section id="categorias" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-3  font-secondary">
            Nossas Categorias
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => {
            if(!cat.imageUrl || cat.imageUrl.length <= 0) return;

            return (
               <motion.div
                key={cat.name}
                className="group relative overflow-hidden rounded-lg cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <Link href={`/catalogo?category=${encodeURIComponent(cat.name)}`}>
                  <div className="aspect-[3/4] overflow-hidden">
                  <Image
                    src={cat.imageUrl}
                    alt={cat.name}
                    width={400} 
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent flex flex-col justify-end p-6">
                  <h3 className="font-heading text-2xl text-card mb-1">{cat.name}</h3>
                  <p className="font-body text-sm text-card/80">{cat.description}</p>
                </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
