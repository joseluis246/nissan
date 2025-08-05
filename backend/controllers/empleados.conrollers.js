import {ModeloEmpleados} from "../models/empeados.model.js";
import { ModeloDesempleado} from "../models/desempleado.model.js";

ModeloEmpleados.create({
    name:"lukas",
    edad:"40",
    sueldo:"2000"
},
{
    name:"lomas",
    edad:"1000",
    sueldo:"niguno"
})
ModeloDesempleado.create({
    name:"maria gozo",
    edad:"24",
    sueldo:"2000"
},
{
    name:"mordekai",
    edad:"23",
    sueldo:"2000"
},
{
    name:"rigbig",
    edad:"23",
    sueldo:"2000"
})


export const test = ()=>{
    console.log("Funciuon para llamar al conrolador  desde app.js")

}