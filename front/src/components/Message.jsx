

function Message() {
  return (
    <div className="bg-[rgb(0,134,186)] h-screen md:w-[35%] lg:w-[64%] hidden text-white px-8 md:flex md:flex-col md:items-center  lg:pt-34">
      <div className="md:my-auto md:w-full md:overflow-y-auto md:scrollbar-none md:flex md:flex-col md:items-center md:gap-13 md:h-screen md:pt-20 lg:pt-0">
        <div className="lg:w-148 lg:pt-4">
        <div className="pb-15 flex flex-col lg:flex-row">
            <span><img src="/alert.png" alt="" width="50"/></span>
            <p className="text-3xl lg:ml-9">Cuidate de las estafas</p>
        </div>
        
        <div>
            <p className="pb-7 text-[17px]">Nunca vamos a pedirte token digital para ingresar a BNA+ ni para actualizar tus datos. Sólo es necesario para confirmar operaciones que hayas realizado.</p>

            <p className="pb-7 text-[17px]">Nunca iniciaremos un contacto o conversación para que informes o confirmes tus claves, pin, token u otros datos sensibles a través de redes sociales, correo electrónico, mensaje de Whatsapp, mensaje de texto o llamado telefónico.</p>

            <p className="pb-7 text-[17px]">Si recibís mensajes de actualización de programas, o una pantalla de bloqueo te pide que ingreses tu token digital, no lo hagas. Significa que tu computadora se encuentra infectada y estás siendo víctima de una estafa.</p>
        </div>
        </div>

        <div className="bg-white text-[#5d5d5d] text-[17px] px-4 w-full rounded-lg h-17 flex items-center">
            <span><img src="/headphones.png" alt="" width="25"/></span>
            <p className="ml-3"> Comunicate al 0810-666-4444 de lunes a viernes de 8 a 20 hs para que podamos ayudarte.</p>
        </div>
      </div>
    </div>
  )
}

export default Message