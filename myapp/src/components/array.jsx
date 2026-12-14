

function Array(){
    let num=[3,67,45,88,59,32,74,80,67,22,1,20]
    return(
        <div>
            <ul>
                {
                    num.map((num,index)=>( 
                    <li>{num} - {num % 2 === 0 ? "Even" : "Odd"}</li>
                    ))
                }
            </ul>
        </div>
    )
}
export default Array