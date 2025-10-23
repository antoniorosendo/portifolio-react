function Projetos() {
    return(
        <section id="projetos">
            <h2>Meus Projetos</h2>
            <div className="projetos-grid">
                <div className="projeto-card"> 
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOQWfjHxEi0_5eNoCytj9fchQFlwUuuF5S1Q&s" alt="Projeto 1" />
                    <h3>Projeto 1</h3>
                    <p>Descrição do projeto 1</p>                
                </div>
                <div className="projeto-card"> 
                    <img src="https://ecoaliza.com.br/wp-content/uploads/2024/07/allianzparque_3RE0H5.jpg" alt="Projeto 1" />
                    <h3>Projeto 2</h3>
                    <p>Descrição do projeto 2</p>                
                </div>
            </div>
        </section>
    );
}

export default Projetos;