import React from 'react'

const Partone = ({data,liked}) => {
    // if(liked){
    //     return(
    //         <li>{data}</li>
    //     )
    // }
    // else{
    //     return(
    //         <li>{data}❌</li>
    //     )
    // }
    // return(
    //     <li>
    //         {liked? data+"":data +"❌"}
    //     </li>
    // )
    return(
        <li>
            {liked ? <del>{data}</del>:data+"❌"}
        </li>
    )

}

export default Partone
