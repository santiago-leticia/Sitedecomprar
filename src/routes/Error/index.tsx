import Cabecalho from "../../components/Cabecalho";
import Rodape from "../../components/Rodape";
import { useNavigate} from "react-router-dom";
export default function Error(){
    const navegacao = useNavigate()

    const voltar=()=>{
        return navegacao("/")
    }

    return(
        <>
            <Cabecalho/>
                <main className="merro">
                    <div>
                        <h2>Error! Página não encontrada</h2>
                    </div>
                    <button onClick={voltar}>Volta a página inicial</button>
                </main> 
            <Rodape/>
        </>
    )
    

}