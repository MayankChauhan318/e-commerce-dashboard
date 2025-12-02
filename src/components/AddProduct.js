import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddProduct=()=> {
    const navigate = useNavigate();
    const [name,setName] = useState('');
    const [price,setPrice] = useState('');
    const [category,setCategory] = useState('');
    const [company,setCompany] = useState('');
    const [error,setError]  = useState(false);

    const addProduct=async()=> {
        if(!name || !price || !category || !company) {
        setError(true)
        return false;
        }
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        let result = await fetch('http://localhost:5000/add-product',{
            method:'post',
            body:JSON.stringify({name,price,category,company,userId}),
            headers:{
                'Content-Type':'application/json',
                authorization: `bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        })
        result = await result.json()
        if(result) {
            toast.success("Product Added Successfully");
            navigate('/')
        }
    }

    return(
        <div className="product">
            <h1>Add Product</h1>
            <input type="text" placeholder="Enter product name" className="inputbox" value={name}
            onChange={(e)=>setName(e.target.value)}/>
            {error && !name && <span className="invalid-input">Enter Valid name</span>}
            <input type="text" placeholder="Enter product price" className="inputbox" value={price}
            onChange={(e)=>setPrice(e.target.value)}/>
            {error && !price && <span className="invalid-input">Enter Valid price</span>}
            <input type="text" placeholder="Enter product category"  className="inputbox" value={category}
            onChange={(e)=>setCategory(e.target.value)}/>
            {error && !category && <span className="invalid-input">Enter Valid category</span>}
            <input type="text" placeholder="Enter product company" className="inputbox" value={company}
            onChange={(e)=>setCompany(e.target.value)}/>
            {error && !company && <span className="invalid-input">Enter Valid company</span>}
            <button onClick={addProduct} className="appbutton">Add Product</button>



        </div>
    )

}
export default AddProduct;