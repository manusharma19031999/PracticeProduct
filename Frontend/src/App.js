import "./App.css";
import axios from "axios";

import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  Link,
} from "react-router-dom";
import { useEffect, useState } from "react";

function App() {
  const [id, setid] = useState();
  const [name, setname] = useState("");
  const [price, setprice] = useState();
  const [brand, setbrand] = useState("");

  const [productList, setproductList] = useState([]);

  const [deleteId, setdeleteId] = useState();
  const [showbyID, setshowbyID] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log({ id, name, price, brand });
    const response = await axios.post("http://localhost:4000/addProduct", {
      id,
      name,
      price,
      brand,
    });

    console.log(response.data);

    if (response.data.success) {
      alert("Product Added !!");
    }
  };

  const getProducts = async () => {
    const response = await axios.get("http://localhost:4000/getProducts");
    console.log(response.data);

    setproductList(response.data.data);
  };

  useEffect(() => {}, [productList]);

  //
  //

  const deleteProduct = async () => {
    const response = await axios.post("http://localhost:4000/deleteProduct", {
      deleteId,
    });

    console.log(response.data);

    if (response.data.success) {
      alert("Product Deleted Successfully");
    }
  };

  const getProdByID = async () => {
    const response = await axios.post("http://localhost:4000/getProductbyId", {
      showbyID,
    });

    console.log(response);
  };

  return (
    <>
      <fieldset>
        <legend style={{ float: "right" }}></legend>
        <form onSubmit={handleSubmit}>
          <label htmlFor="id">Enter Product Id</label>
          <br />
          <input
            type="text"
            id="id"
            onChange={(e) => {
              setid(e.target.value);
            }}
          ></input>
          <br />

          <label htmlFor="name">Product Name</label>
          <br />
          <input
            type="text"
            id="iname"
            onChange={(e) => {
              setname(e.target.value);
            }}
          ></input>
          <br />

          <label htmlFor="price">Product price</label>
          <br />
          <input
            type="text"
            id="price"
            onChange={(e) => {
              setprice(e.target.value);
            }}
          ></input>
          <br />

          <label htmlFor="brand">Product Brand</label>
          <br />
          <input
            type="text"
            id="brand"
            onChange={(e) => {
              setbrand(e.target.value);
            }}
          ></input>
          <br />

          <button type="submit">Add Product</button>
        </form>
      </fieldset>
      <button onClick={getProducts}>Get All Products</button>

      <br />
      <br />
      <br />

      <label htmlFor="del">Enter Product Id to delete</label>
      <input
        type="text"
        id="del"
        onChange={(e) => {
          setdeleteId(e.target.value);
        }}
      ></input>
      <br />
      <button onClick={deleteProduct}>Delete Product</button>

      <label htmlFor="getbyId">Enter Id to view Product.</label>
      <input
        id="getbyId"
        type="text"
        onChange={(e) => {
          setshowbyID(e.target.value);
        }}
      ></input>
      <button onClick={getProdByID}>Get By Id</button>

      <table style={{ border: "2px dashed black", marginTop: "40px" }}>
        <tbody>
          <tr className="clsss">
            <th className="clsss">ID</th>
            <th className="clsss">Name</th>
            <th className="clsss">Price</th>
            <th className="clsss">Brand</th>
          </tr>
          {productList.map((product) => {
            return (
              <tr key={product._id}>
                <td>{product._id}</td>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>{product.brand}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default App;
