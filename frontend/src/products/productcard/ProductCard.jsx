import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import FaceCreamImg from "../../assets/productCard/faceCream.png";
import FaceScrubImg from "../../assets/productCard/faceScrub.jpg";
import FaceSerumImg from "../../assets/productCard/faceSerum.webp";
import FaceWashImg from "../../assets/productCard/facewash.webp";
import SunProtectionImg from "../../assets/productCard/sunProtection.jpeg";
import ShampooImg from "../../assets/productCard/shampoo.jpeg";
import BodyLotionImg from "../../assets/productCard/lotion.jpeg";
import "./ProductCard.css";

const products = [
  { img: FaceCreamImg, label: "Face Cream" },
  { img: FaceScrubImg, label: "Face Scrub" },
  { img: FaceSerumImg, label: "Face Serum" },
  { img: FaceWashImg, label: "Face Wash" },
  { img: SunProtectionImg, label: "Sun Protection" },
  { img: ShampooImg, label: "Shampoo" },
  { img: BodyLotionImg, label: "Body Lotion" },
];

const ProductCarousel = () => {
  return (
    <div className="product-carousel">
      <h1 className="header">OUR PRODUCTS</h1>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={25}
        slidesPerView={1} // Default for small screens
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          300: { slidesPerView: 1 },
          480: { slidesPerView: 1 },
          600: { slidesPerView: 2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
          1600: { slidesPerView: 5 },
        }}
      >
        {products.map((product, index) => (
          <SwiperSlide key={index}>
            <div className="product-card">
              <img src={product.img} alt={product.label} />
              <h3>{product.label}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductCarousel;

