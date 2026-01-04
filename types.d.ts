import React from "react";

interface customInputs{
    placeholder:string,
    value:string,
    onChangeText:(value:string)=>void,
    label:string,
    secureText:boolean,
    keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}

interface customButton{
    onPress: ()=>void,
    title:string,
    style: string,
    textStyle:string,
    leftIcon:React.ReactNode,
    isLoading:boolean
}

interface createUser{
    name: string,
    email:string,
    password:string
}

interface signIn{
    email:string,
    password:string
}
interface User{
}

interface foodItem{
    id:string,
    $id:string,
    name:string,
    description:string,
    price:number,
    picture:string,
    createdAt:string,
}

export { createUser, customButton, customInputs, foodItem, signIn, User };

