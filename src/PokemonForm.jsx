import { useEffect, useState } from "react";
import Pokemon from "./Pokemon";

const PokemonForm = () => {
    const [pokemon, setPokemon] = useState('')


    const handleSubmit = (e) => {
        e.preventDefault()
    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <input type="text"
                placeholder="Digite o nome do seu pokemon."
                value={pokemon}
                onChange={(e) => setPokemon(e.target.value)} />
            </form>
            {pokemon.trim() ? (<Pokemon P = {pokemon}/>) : (<div></div>)}
        </>
    )
}

export default PokemonForm