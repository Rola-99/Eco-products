import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Footer, Navbar } from "../components";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null); // غيرناها لـ null لأن المنتج كائن واحد وليس مصفوفة
  const [similarProducts, setSimilarProducts] = useState([]);
  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await fetch("/data/products.json");
        const allProducts = await response.json();
        const transformedData = allProducts.map((item) => ({
          ...item,
          image: item.thumbnail,
        }));

        const currentProduct = transformedData.find((p) => p.id === Number(id));
        setProduct(currentProduct);

        if (currentProduct) {
          const related = transformedData.filter(
            (p) =>
              p.category === currentProduct.category &&
              p.id !== currentProduct.id,
          );
          setSimilarProducts(related);
        }
      } catch (error) {
        console.error("خطأ في جلب بيانات المنتجات البيئية:", error);
      }
    };

    getProduct();
  }, [id]); // الكود سيعمل مجدداً في كل مرة يتغير فيها الـ id (مثلاً عند الضغط على منتج مشابه)

  
  const ShowProduct = () => {
    if (!product)
      return <div className="container py-5">Loading Eco Product...</div>;

    return (
      <>
        <div className="container my-5 py-2">
          <div className="row">
            <div className="col-md-6 col-sm-12 py-3">
              <img
                className="img-fluid"
                src={product.image}
                onError={(e) => {
                  e.target.src = "/assets/cover2.jpg";
                }}
                alt={product.title}
                width="400px"
                height="400px"
                style={{ objectFit: "contain" }} // يحافظ على تناسق الصور البيئية
              />
            </div>
            <div className="col-md-6 py-5">
              <h4 className="text-uppercase text-muted">{product.category}</h4>
              <h1 className="display-5">{product.title}</h1>
              <h3 className="display-6 my-4">${product.price}</h3>
              <p className="lead">{product.description}</p>

              
              <div className="mt-4">
                <h6 className="text-success fw-bold">
                  Eco-Friendly Highlights:
                </h6>
                
              </div>

              <button
                className="btn btn-outline-success"
                onClick={() => addProduct(product)}
              >
                Add to Cart
              </button>
              <Link to="/cart" className="btn btn-success mx-3">
                Go to Cart
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  };

  // دالة عرض المنتجات المشابهة (داخل الـ Marquee)
  const ShowSimilarProduct = () => {
    return (
     <>
      <div className="py-4 my-4">
        <div className="d-flex">
          {similarProducts.map((item) => {
            return (
               <div
               key={item.id}
               className="card mx-4 text-center"
               style={{ width: "18rem" }}
               >
                <img
                className="card-img-top p-3"
                src={item.image}
                onError={(e) => {
                   e.target.src = "/assets/cover3.jpg";
                }}
                alt="Card"
                height={300}
               />
                <div className="card-body">
                   <h5 className="card-title">{item.title.substring(0, 15)}...</h5>
                   <button
                     className="btn btn-dark m-1"
                     onClick={() => addProduct(item)}
                   >
                     Add to Cart
                   </button>
                </div>
               </div>
              );
           })}
        </div> 
      </div>
     </>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="row">
          <ShowProduct />
        </div>
        <div className="row my-5 py-5">
          <div className="d-none d-md-block">
            <h2 className="mb-4 text-center">
              You May Also Like (Eco Collection)
            </h2>
            <Marquee pauseOnHover={true} pauseOnClick={true} speed={50}>
              <ShowSimilarProduct />
            </Marquee>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Product;
