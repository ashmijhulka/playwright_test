//fixture is pre defined.in playwright request fixture is used for testing api
// diff requests /get,/post,/put,/patch,/delete
//api returns response codes
//200-- positive response--success--/get to fetch the data
//201--created--post request to create a new user 
//204--no content--deletion of a data and it is successfully deleted
//400--bad request--invalid request,when given data is invalid in the request
//401--unauthorized--invalid auth-- missing auth
//403--forbidden--no permission --access denied
//404--not found--if the response or data we fetch for doesn't exist
//500--internal server error
//502--Bad gateway--server side issue
//503--Service unavailable--when server is temporary down or stopped

// /get--To fetch data
import {test,expect } from '@playwright/test'
import { request } from 'node:http'
test('/get request to fetch users',async({request})=>{
    const response= await request.get('https://jsonplaceholder.typicode.com/users/1')
    expect(response.ok()).toBeTruthy()
    const result=await response.json()//to convert api code to json 
    console.log(result)


})
test('/post request to create users',async({request})=>{
    const response=await request.post('https://jsonplaceholder.typicode.com/users',{
        data:{
            name:"Dan",
            email:"danhoward@test.com",
            
        }

    })
expect(response.status()).toBe(201)
const result=await response.json()
console.log(result)
})
test('/patch request to update partial data of an user',async({request})=>{
    const response=await request.patch('https://jsonplaceholder.typicode.com/users/1',{
        data:{
            email:"testuseraa@gmail.com"
        }

    })
    expect(response.status()).toBe(200)
    const result=await response.json()
    console.log(result)
})
test('/put request to update users entire data',async({request})=>{
    const response=await request.put('https://jsonplaceholder.typicode.com/users/1',{
        data:{
            name:"Alex Zero",
            email:"alexzero@gmail.com"
        }
    })
    expect(response.status()).toBe(200)
    const result= await response.json()
    console.log(result)

})
test.only('Delete request to delete user',async({request})=>{
    const response=await request.delete('https://jsonplaceholder.typicode.com/users/1')
    expect(response.status()).toBe(200)


})