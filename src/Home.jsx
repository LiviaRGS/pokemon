import PokemonForm from "./PokemonForm"

const Home = () => {

    return (
        <>
            <h1>Esse pokemon é bom contra o Cinderace?</h1>
            <h2>(Baseado apenas em seus tipos)</h2>
            <div>
                <PokemonForm/>
            </div>
        </>
    )
}

export default Home