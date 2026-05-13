function App(props){
 
    return(
        <div>
            <button style={{background:props.color}}>{props.label}</button>

        </div>
    )
}

export default function Button(){

    return(
    <div>
        <App label="submit" color="red" />
    </div>
    )

}