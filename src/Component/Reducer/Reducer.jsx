import { useReducer } from "react"
import "./style.css"
export default function Reducer() {
    const initialState = {
        userName:"",
        password:"",
        email:""
    }
    const reducer = (state,action)=>{
        switch(action.type){
            case "input":
                return{...state,[action.field]:action.value}
                case "reset":
                return initialState
                default:return state
            }
        }
        const [state,dispatch] = useReducer(reducer,initialState)
    const handelChange = (e)=>{
        dispatch({
            type :"input",
            field:e.target.name,
            value:e.target.value
        })
    }
    const handelSubmit = (e)=>{
        e.preventDefault()
        console.log(state)
        handelReset()
    }
    const handelReset = ()=>{
        dispatch({type:"reset"})
    }
  return (
    <div>
        <h1>Reducer</h1>
        <form className="form" onSubmit={handelSubmit}>
            <label>user name :
                <input type="text" name="userName" onChange={handelChange} value={state.userName} />
            </label>
            <label>password :
                <input type="text" name="password" onChange={handelChange} value={state.password}/>
            </label>
            <label>email :
                <input type="email" name="email" onChange={handelChange} value={state.email} />
            </label>
            <button type="button" onClick={handelReset}>reset</button>
            <button>submit</button>
        </form>
    </div>
  )
}

