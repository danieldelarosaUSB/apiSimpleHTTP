const http = require('http');
const {clientes}=require('./clientes');
const server=http.createServer((req,res)=>{
    const ruta=req.url;
    if(ruta=="/"){
        return res.end('Bienvenido al API');
    }
    if(ruta=="/clientes"){
        res.setHeader('content-type','application/json');
        return res.end(JSON.stringify(clientes));
    }
    res.statusCode=404;
    res.end('recurso no encontrado')
});

server.listen(3000,()=>{
    console.log("Server started on port 3000");
})