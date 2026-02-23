import React, { useState, useEffect } from "react";
import { Link , useParams } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import toast from "react-hot-toast";
import { Footer , Navbar } from "../components"


const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]); // جعلتها مصفوفة فارغة في البداية
  let componentMounted = true;

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    let componentMounted = true;
    const getProducts = async () => {
      
      const response = await fetch("https://dummyjson.com/products/");
      const jsonData = await response.json();
      if (componentMounted) {
        const transformedData = jsonData.products.map((product)=>
         ({...product, image: product.thumbnail}));
        setData(transformedData);
        setFilter(transformedData);
      }
    };
    getProducts();

    return () => {
      componentMounted = false;
    };
  }, []);

  const filterProducts = (cat) => {
    const updatedList = data.filter((item) => item.category === cat);
    setFilter(updatedList);
  };

  const ShowProducts = () => {
    return (
      <>
        <div className="buttons text-center py-5">
          <button
            className="btn btn-sm m-2 btn-outline-success"
            onClick={() => setFilter(data)}
          >
            All
          </button>

          <button
            className="btn btn-outline-success btn-sm m-2"
            onClick={() => filterProducts("beauty")} // غيرت الاسم ليطابق بيانات dummyjson
          >
            Beauty
          </button>

          <button
            className="btn btn-outline-success btn-sm m-2"
            onClick={() => filterProducts("fragrances")} // غيرت الاسم ليطابق بيانات dummyjson
          >
            Fragrances
          </button>

          <button
            className="btn btn-outline-success btn-sm m-2"
            onClick={() => filterProducts("furniture")}
          >
            Furniture
          </button>

          <button
            className="btn btn-outline-success btn-sm m-2"
            onClick={() => filterProducts("groceries")}
          >
            Groceries
          </button>
        </div>

        {/* إضافة ?. للتأكد أن المصفوفة موجودة قبل عمل map */}
        {filter?.map((product) => {
          return (
            <div
              id={product.id}
              key={product.id}
              className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4"
            >
              <div className="card text-center h-100" key={product.id}>
                <img
                  className="card-img-top p-3"
                  src={product.image}
                  onError={(e)=>{e.target.src ="/assets/cover1.jpg"}} // في dummyjson الاسم هو thumbnail وليس image
                  alt={product.title}
                  height={300}
                />
                <div className="card-body">
                  <h5 className="card-title">
                    {product.title.substring(0, 12)}...
                  </h5>
                  <p className="card-text">
                    
                    {product.description?.substring(0, 90)}...
                  </p>
                </div>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item lead">$ {product.price}</li>
                </ul>

                <div className="card-body">
                  <Link
                    to={"/product/" + product.id}
                    className="btn btn-dark m-1 btn-outline-success"
                  >
                    Buy Now
                  </Link>
                  <button
                    className="btn btn-whit m-1 btn-outline-success"
                    onClick={() => {
                      toast.success("Added to cart");
                      addProduct(product);
                    }}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </>
    );
  };

  return (
    <>
      <div className="container my-3 py-3">
        <div className="row">
          <div className="col-12">
            <h2 className="display-5 text-center text-success">Eco-friendly</h2>
            <hr />
          </div>
        </div>
        <div className="row justify-content-center">
          <ShowProducts />
        </div>
      </div>
    </>
  );
};

export default Products;
