function order(){
    return new Promise((resolve)=>{
        resolve("Order")
    }
)}
function dispatch(){
    return new Promise((resolve)=>{
        resolve("dispatch")
    }
)}
function shipping(){
    return new Promise((resolve)=>{
        resolve("shipped")
    }
)}
function deliver(){
    return new Promise((resolve)=>{
        resolve("deliverd")
    })
}
order().then((orderres)=>{
    console.log(orderres)
    dispatch().then((disres)=>{
        console.log(disres)
        shipping().then((shipres)=>{
            console.log(shipres)
            deliver().then((devres)=>{
                console.log(devres)
            })
        })
    })
})