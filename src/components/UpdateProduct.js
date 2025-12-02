import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

const UpdateProduct=()=> {
    const navigate = useNavigate();
    const [name,setName] = useState('');
    const [price,setPrice] = useState('');
    const [category,setCategory] = useState('');
    const [company,setCompany] = useState('');
    const [error,setError]  = useState(false);
    const params = useParams();

    useEffect(()=> {
        getProductDetails();
    },[])

    const getProductDetails=async()=>{
        let result = await fetch(`http://localhost:5000/product/${params.id}`,{
            headers:{
                authorization: `bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        })
        result  = await result.json();
        setName(result.name)
        setPrice(result.price)
        setCategory(result.category)
        setCompany(result.company)
    }

    const updateProduct=async()=> {
       let result = await fetch(`http://localhost:5000/product/${params.id}`,{
        method: 'Put',
        body: JSON.stringify({name, price, category, company}),
        headers:{
            'Content-Type':'application/json',
            authorization: `bearer ${JSON.parse(localStorage.getItem('token'))}`
        }
       });
       result  = await result.json();
       toast.success('Product Update Successfully')
       navigate('/')
    }

    return(
        <div className="product">
            <h1>Update Product</h1>
            <input type="text" placeholder="Enter product name" className="inputbox" value={name}
            onChange={(e)=>setName(e.target.value)}/>
            <input type="text" placeholder="Enter product price" className="inputbox" value={price}
            onChange={(e)=>setPrice(e.target.value)}/>
            <input type="text" placeholder="Enter product category"  className="inputbox" value={category}
            onChange={(e)=>setCategory(e.target.value)}/>
            <input type="text" placeholder="Enter product company" className="inputbox" value={company}
            onChange={(e)=>setCompany(e.target.value)}/>
            <button onClick={updateProduct} className="appbutton">Update Product</button>
        </div>
    )

}
export default UpdateProduct;