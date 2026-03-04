// type ChildProps={
//     sendMessage:(msg:string)=>void;
// }
type User={
    name:string,
    city:string
}
type sendMessageProps={
    sendMessage:(user:User)=>void
}
function Child({sendMessage}:sendMessageProps){
    const childMessage=()=>{
        // sendMessage("hello parent how r u")
        const user={
            name:"hema",
            city:"bang"
        }
        sendMessage(user)

    }
    return(
        <>
        <button onClick={childMessage} >send</button>
        </>
    )
}
export default Child