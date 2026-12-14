// function Home()
// {
//     return(
//         <div>
//             <h1>my personal diary</h1>
//             <p>this diary is all about me. to know more about me,visit the about me page</p>
//         </div>
//     )
// }
// export default Home

// function Home(){
//     let isLoggedIn= true
//     let msg;

//     if(isLoggedIn){
//         msg='welcome user'
//     }
//     else{
//         msg='please log in!'
//     }

//     return(
//         <div>
//             <h1>{msg}</h1>
//         </div>
//     )
// }
// export default Home

function Home(){

    const IsLoggedIn = false
    return(
        <div>
            {IsLoggedIn ?(
        <h1>welcome user</h1>
    ):(
        <h1>please login</h1>
    )}
    </div>
    )
}
export default Home