import { useState } from "react";
import { Link } from "react-router-dom";

const Pokemon = ({P}) => {
    return(
        <>
            <Link to = {'/pokemon/'+P}>{P}</Link>
        </>
    )
}

export default Pokemon