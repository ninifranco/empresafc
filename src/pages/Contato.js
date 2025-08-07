import Navbar from "../componentes/Navbar";
import Footer from "../componentes/Footer";


const Contato = () =>{
    return(
        <div>
        <h1>Contatos</h1>
        <Navbar />
        <div className="form-container">
            <form className="formulario">
                <label className="titulo-form" for="nome">Nome: </label>
                <input type="text" id="nome" name="nome" required placeholder="Digite seu nome"/>
 
                <label className="titulo-form" for="nome">Email: </label>
                <input type="text" id="email" name="email" required placeholder="Digite seu email"/>
 
                <label className="titulo-form" for="nome">Mensagem: </label>
                <textarea type="text" id="mensagem" name="mensagem" required placeholder="Digite sua mensagem"/>
 
                <button onClick ={function ExibirMensagem(){ alert("Mensagem enviada com sucesso!")} }>Enviar </button>
            </form>
        </div>
        </div>
        

    )
}
export default Contato