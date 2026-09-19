import React from "react";
import "./BrandClosing.css";
import modelimg from '../../assets/into/modelimage.png'

const BrandClosing = () => {
  return (
    <section className="brand-closing">
      <div className="closing-image">
        <img
          src={modelimg}
          alt="Leogard product"
        />
      </div>
    </section>
  );
};

export default BrandClosing;
