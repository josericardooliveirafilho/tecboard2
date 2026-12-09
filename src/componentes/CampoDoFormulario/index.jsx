import "./campo-formulario.estilos.css"

export function CampoDoFormulario({ children }) {
  return (
    <fieldset className="campo-form">{children}</fieldset>
  )
}