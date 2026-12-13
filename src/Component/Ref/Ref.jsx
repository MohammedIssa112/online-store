import { useRef ,useEffect,useState} from "react"
export default function Ref() {
    const inputF = useRef(null)
    const count = useRef(0)
    const [counter,setCounter] = useState(0)
    const handelFocus =()=>{
        inputF.current.focus()
    }
    // const handelCount = ()=>{
    //     count.current ++
    //     console.log(count.current)
    // }
    // useEffect(()=>{
    //     console.log(count.current + 1)
    // },[counter])
  return (
    <div>
        <h1>Ref</h1>
        <input ref={inputF} type="text" />
        <button onClick={handelFocus}>focus</button>
        <h2>{counter}</h2>
        <button  onClick={()=>{
            count.current++
            console.log(count.current)
        } }>increes</button>
    </div>
  )
}

