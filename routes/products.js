import express from "express"

const router= express.Router()

const products=[{id:1,title:"shoes"}]

router.get("/",(req,res)=>{
    res.json(products)
})

router.post("/",(req,res)=>{
    const productTitle= req.body.title
    if(!productTitle){
        return res.status(400).json({error: "no product title added"})
    }
    const newProduct= {id: products.length+1, title:productTitle}
    products.push(newProduct)
    res.status(201).json(newProduct)
})

router.get("/:id",(req,res)=>{
    const id=Number(req.params.id)

    if(!id){
        return res.status(404).json({error: "missing id"})
    }
    const product= products.find(u=>u.id===id)
    if(!product){
        return res.status(404).json({error: "no product found"})
    }

    res.status(200).json(product)
})

router.put("/:id",(req,res)=>{
    const productTitle= req.body.title
    const id=Number(req.params.id)
    const product= products.find(u=>u.id===id)
    if(!id){
        return res.status(404).json({error: "missing id"})
    }
        
    if(!product){
        return res.status(404).json({error: "no product added"})
    }
    if(!productTitle){
        return res.status(400).json({error: "no product title added"})
    }

    

    product.title=productTitle
    res.json(product)

})

router.delete("/:id",(req,res)=>{
    const id=Number(req.params.id)
    const productIndex=products.findIndex(u=>u.id===id)

    if(!id){
        return res.status(404).json({error: "missing id"})
    }

    if(productIndex===-1){
        return res.status(404).json({error: "index not found"})
    }

    products.splice(productIndex,1)

    res.json({message: " product deleted"})
    
})

export default router