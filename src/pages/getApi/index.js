import { useEffect, useState } from "react"

export default function  GetApi() {
    const [users,setUsers]=useState([])
    const [input , setInput] = useState("")
    const [filteredUsers,setFilteredUsers]=useState([])
    // const [id,setId]=useState(1)
    const handelInput =(e)=>{
        setInput(e.target.value)
    }
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data))
    },[])
    useEffect(()=>{
        setFilteredUsers(users)
    },[users])
    useEffect(()=>{
        const filterArr = users.filter(user =>(
            user.name.toLowerCase().includes(input)
        ))
        setFilteredUsers(filterArr)
    },[input,users])
    return(
        <div>
            <input  className="search" onInput={handelInput} />
            {filteredUsers.map(user => (
                        <h2 key={user.id}>{user.name}</h2>
                )
            )}
           

        </div>
    )
}