

export enum Street{
    harimon="Harimon 245",
    haela = "Haela 10",
   
}

export interface Address{
    zip:string,
    city:string,
    country:string,
    street:Street
}