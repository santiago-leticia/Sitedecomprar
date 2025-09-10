import Menu from "./Menu"

export default function Cabecalho(){
    return(
       <header>
            <section>
                <img src="/logo.png" alt="" />
                <h4>Ponto Geek</h4>
            </section>
            <Menu/>
            <button>Conta</button>
       </header> 
    )

    
}