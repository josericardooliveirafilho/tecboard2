import { TituloDoFormulario } from '../TituloDoFormulario';
import { CampoDoFormulario } from '../CampoDoFormulario';
import { Label } from '../Label';
import { CampoDeEntrada } from '../CampoDeEntrada';
import './formulario-de-evento.estilos.css';
import { Botao } from '../Botao';
import { ListaSuspensa } from '../ListaSuspensa';

export function FormularioDeEvento({ temas, aoSubmeter }) {
  function aoSubmeterForm(formData) {
    const evento = {
      capa: formData.get('capaEvento'),
      tema: temas.find(function (item) {
        return item.id == formData.get('temaEvento')
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento'),
    };

    aoSubmeter(evento);
  }
  
  return (
    <form className='form-evento' action={aoSubmeterForm}>
      <TituloDoFormulario>
        Preencha para criar um evento:
      </TituloDoFormulario>

      <div className="campos">
        <CampoDoFormulario>
          <Label htmlFor='capaEvento'>Qual o endereço da imagem da capa?</Label>
          <CampoDeEntrada
            type='text'
            id='capaEvento'
            placeholder='http://...'
            name='capaEvento'
          />
        </CampoDoFormulario>
        
        <CampoDoFormulario>
          <Label htmlFor='nomeEvento'>Qual o nome do evento?</Label>
          <CampoDeEntrada
            type='text'
            id='nomeEvento'
            placeholder='Summer Dev hits'
            name='nomeEvento'
          />
        </CampoDoFormulario>

        <CampoDoFormulario>
          <Label htmlFor='dataEvento'>Data do evento</Label>
          <CampoDeEntrada
            type='date'
            id='dataEvento'
            name='dataEvento'
          />
        </CampoDoFormulario>

        <CampoDoFormulario>
          <Label htmlFor='temaEvento'>Tema do evento</Label>
          <ListaSuspensa id="temaEvento" name="temaEvento" itens={temas} />
        </CampoDoFormulario>
      </div>

      <div className="acoes">
        <Botao>
          Criar evento
        </Botao>
      </div>
    </form>
  )
}