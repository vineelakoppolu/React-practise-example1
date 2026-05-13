function Card(props){


//     let type;
//     if(props.price>0){
//         type="Paid"
//     }
//     else{
//         type = "Free"
    
// }
    return(
        <div style={{padding:"20px", margin:"20px"}}>
            <h2>{props.title}</h2>
            <p>{props.description}</p>
            <p>{props.price > 0 ? "Paid":"Free"}</p>
        </div>

    );
}
export default Card;


