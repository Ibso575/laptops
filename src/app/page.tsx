import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroBanner from "@/components/HeroBanner";
import ProductsCarousel from "@/components/ProductsCarousel";
import ZipBanner from "@/components/ZipBanner";
import CategorySection from "@/components/CategorySection";
import BrandsBanner from "@/components/BrandsBanner";
import InstagramSection from "@/components/InstagramSection";
import TestimonialSection from "@/components/TestimonialSection";
import { Product } from "@/types";

// Fetch data from DummyJSON
async function getProducts(category?: string, limit: number = 20): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 1000)); // Artificial delay for testing
  try {
    const url = category 
      ? `https://dummyjson.com/products/category/${category}?limit=${limit}`
      : `https://dummyjson.com/products?limit=${limit}`;
      
    const res = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    const data = await res.json();
    return data.products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function Home() {
  const allProducts = await getProducts(undefined, 50);
  const laptopProducts = await getProducts("laptops", 20);
  
  // Create slices for different sections to ensure they are not empty
  const newProducts = allProducts.slice(0, 10);
  const customBuilds = laptopProducts.length > 0 ? laptopProducts.slice(0, 5) : allProducts.slice(10, 15);
  const msiLaptops = laptopProducts.length > 5 ? laptopProducts.slice(5, 10) : allProducts.slice(15, 20);
  const desktops = allProducts.slice(20, 25);
  const monitors = allProducts.slice(25, 30);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white overflow-x-hidden">
      <Header />

      <HeroBanner />
      
      <main className="flex-grow w-full">
        <ProductsCarousel title="New Products" products={newProducts} />
        
        <ZipBanner />

        <CategorySection 
          title="Custom Builds"
          tabs={["MSI GS Series", "MSI GT Series", "MSI GL Series", "MSI GE Series"]}
          bannerImage="https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=1000&auto=format&fit=crop"
          bannerTitle="Custom Builds"
          products={customBuilds}
        />

        <CategorySection 
          title="MSI Laptops"
          tabs={["MSI GS Series", "MSI GT Series", "MSI GL Series", "MSI GE Series"]}
          bannerImage="https://images.unsplash.com/photo-1625842268584-8f3296236761?q=80&w=1000&auto=format&fit=crop"
          bannerTitle="MSI Laptops"
          products={msiLaptops}
        />

        <CategorySection 
          title="Desktops"
          tabs={["MSI Infinite Series", "MSI Trident", "MSI Aegis", "MSI Nightblade"]}
          bannerImage="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1000&auto=format&fit=crop"
          bannerTitle="Desktops"
          products={desktops}
        />

        <CategorySection 
          title="Gaming Monitors"
          tabs={["MSI Optix Series", "MSI MAG Series", "MSI MPG Series"]}
          bannerImage="https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=1000&auto=format&fit=crop"
          bannerTitle="Gaming Monitors"
          products={monitors}
        />

        <BrandsBanner />
        
        <InstagramSection />
        
        <TestimonialSection />
      </main>

      <Footer />
    </div>
  );
}
