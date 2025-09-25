import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
import axios from "axios";

const PokemonShow = () => {
    const {pokemon} = useParams();

    const [dados, setDados] = useState("");
    const [carregando, setCarregando] = useState(true);
    
    useEffect(() => {
        const buscaDados = async () => {
            try {
                console.log('https://pokeapi.co/api/v2/pokemon/'+pokemon)
                const resposta = await axios.get('https://pokeapi.co/api/v2/pokemon/'+pokemon);
                const types = ["ground","water","rock"]
                const typesbad = ["ice","bug","steel","grass"]
             
                let image = Math.floor(Math.random() * 10) == 5 ? resposta.data.sprites.front_shiny : resposta.data.sprites.front_default
               
                if(pokemon != "cinderace"){
                    let bom = 0
                    for(let tipo of resposta.data.types){
                        for(let teste of types){
                            if(tipo.type.name == teste){
                                bom++
                            }
                        }
                        for(let teste of typesbad){
                            if(tipo.type.name == teste){
                                bom--
                            }
                        }
                    }

                    switch(bom){
                        case -2:
                            setDados(["Não! "+pokemon+" não é nada bom contra Cinderace, ele é terrível! Nossa!",image])
                        break
                        case -1:
                            setDados(["Não! "+pokemon+" não é bom contra Cinderace, o pokemon é ruim contra ele.",image])
                        break
                        case 0:
                            setDados(["Não! "+pokemon+" não é bom contra Cinderace, mas também não é ruim.",image])
                        break
                        case 1:
                            setDados(["Sim! "+pokemon+" é bom(na teoria) contra o Cinderace!",image])
                        break
                        case 2:
                            setDados(["Sim! "+pokemon+" é super, ultra incrível(na teoria) contra o Cinderace!",image])
                        break
                    }
        
                    console.log(resposta.data.sprites.front_default)
                }else{
                    setDados("Apenas um Cinderace é tão bom quanto outro Cinderace!!! Sim!!! >:)")
                }
            }catch(erro){
                console.log(erro);
                alert('Erro! Certifique-se que o pokemon digitado existe')
            }finally{
                setCarregando(false)
            }
        } 
        buscaDados();
       
    }, []);
    return (
        <div>
            <div>{carregando ? "Carregando..." : ""}</div>
            <div>
                {dados != "" ? dados[0] : "pera"}
            </div>
            <img src={dados != "" ? dados[1] : "pera"} alt={pokemon} width="300" />
        </div>
    )
    
}

export default PokemonShow