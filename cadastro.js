const form = document.querySelector('form');

const btn = document.querySelector('.darkmode-btn');
btn.addEventListener('click',()=>{
    document.body.classList.toggle('darkmode');
});

form.addEventListener('submit', async(event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const dados = Object.fromEntries(formData);
    
    const resposta = await fetch('https://698a0fe6c04d974bc6a13d2d.mockapi.io/api/info',{
    method:'POST',
    headers:  {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
});

if (resposta.ok) {
    alert('Formulario enviado com sucesso!');
    form.reset();
} else {
    alert('Erro ao enviar formulario');
}
});