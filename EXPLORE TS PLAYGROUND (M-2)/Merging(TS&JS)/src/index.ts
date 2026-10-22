// import axios, { AxiosResponse } from "axios"
// interface Todo{
//   userId: number
//   id: number
//   title: string
//   completed: boolean
// }
// const factData = async () => {
//   try {
//     const response: AxiosResponse<Todo> = await axios.get("https://jsonplaceholder.typicode.com/todos/1")
//     console.log("Todo: ",response.data)
//   } catch (error: any) {
//     if (axios.isAxiosError(error)) {
//       console.error("Axios Error", error.message)

//       if (error.response) {
//         console.log("Status: ", error.response.status)
//         console.log("Data: ", error.response.data)
//       }
//     } else {
//       console.error("Error", error.message)
//     }
//   } 
// }
// factData()

import express, {Request,Response} from "express"

const app = express()
const port = 3000

app.get('/', (request:Request, response:Response) => {
  response.send("Hello, TS with Express!")
})
app.listen(port, () => console.log(`Server running on port ${port}`))
