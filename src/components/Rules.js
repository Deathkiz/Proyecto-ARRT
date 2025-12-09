import React from 'react';
import '../App.css';

export default function Rules() {
  return (
    <div className="register-page container">
      <div className="register-card">
        <h2>Normas del foro</h2>
        <p className="register-sub">Bienvenido al Foro Universitario de Deportes. Este espacio está diseñado para promover el intercambio respetuoso de ideas, experiencias y opiniones relacionadas con el deporte en la comunidad académica. Para garantizar una convivencia armónica y una participación constructiva, todos los usuarios deben cumplir las siguientes normas:</p>
        <ol>
          <li>Respeto entre usuarios.</li>
          <ul>
            <li>
              No se tolerarán insultos, ataques personales, burlas, lenguaje ofensivo o cualquier forma de discriminación.
            </li>
            <li> 
              Las críticas deben enfocarse en ideas, no en personas.
            </li>
            <li> 
              Evita los conflictos innecesarios y promueve el diálogo constructivo.
            </li>
          </ul>
          <li>Contenidos permitidos.</li>
          <ul>
            <li>
              Todas las publicaciones deben estar relacionadas con deportes: noticias, análisis, eventos, experiencias personales, entrenamientos, resultados, debates, etc.
            </li>
            <li>
              Se permite contenido de diferentes disciplinas sin distinción (fútbol, básquet, natación, e-sports, entre otros).
            </li>
            <li>
              Prohibido publicar contenido ajeno al tema del foro o con intenciones de desviar conversaciones.
            </li>
          </ul>
          <li>Prohibición de contenido inapropiado</li>
          <ul> 
            <li>
              No se permite contenido sexual, violento, ilegal, discriminatorio o que vaya en contra de los valores universitarios.
            </li>
            <li> 
              Prohibido compartir material con derechos de autor sin permiso.
            </li>
            <li> 
              No se aceptan imágenes o videos que vulneren la privacidad de terceros.
            </li>
          </ul>
          <li>Publicidad y spam</li>
          <ul>
            <li>
              Queda estrictamente prohibido publicar anuncios comerciales, enlaces promocionales, cadenas, spam o invitaciones a plataformas externas sin autorización previa de los administradores.
            </li>
            <li>
              Se permiten invitaciones a eventos deportivos universitarios siempre que sean reales, verificables y relevantes.
            </li>

          </ul>
          <li>Información personal.</li>
          <ul>
            <li>
              No compartas datos personales tuyos o de terceros (números de teléfono, direcciones, documentos, etc.).
            </li>
            <li>
              Si un usuario comparte información privada sin consentimiento, será sancionado de inmediato.
            </li>
          </ul>
          
          <li>Conducta dentro de las discusiones.</li>
          <ul>
            <li>
              Antes de publicar, revisa si ya existe un hilo similar para evitar duplicados.
            </li>
            <li>
              Mantén las discusiones centradas en el tema del hilo.
            </li>
            <li>
              Utiliza títulos claros y descripciones precisas al crear nuevas publicaciones.
            </li>
          </ul>

          <li>Uso adecuado del lenguaje.</li>
          <ul>
            <li>
              Evita mayúsculas excesivas (equivalen a gritar).
            </li>
            <li>
              Cuida la gramática y la ortografía para facilitar la lectura.
            </li>
            <li>
              No utilices lenguaje vulgar o expresiones agresivas.
            </li>
          </ul>
          <li>Responsabilidad del contenido publicado.</li>
          <ul>
            <li>
              Cada usuario es responsable de lo que publica.
            </li>
            <li>
              El comité de moderación se reserva el derecho de editar, mover o eliminar contenido que incumpla las normas.
            </li>
            <li>
              Las decisiones de moderación son definitivas, pero pueden ser apeladas con argumentos respetuosos.
            </li>
        
          </ul>
          <li>Sanciones.</li>
          <ul>
            <il>
              Advertencias por escrito.
            </il>
            <il>
              Eliminación de publicaciones.
            </il>
            <il>
              Suspensión temporal de la cuenta.
            </il>
            <il>
              Expulsión definitiva en casos graves o reiterados.
            </il>
          </ul>
        </ol>
        <div style={{marginTop:12}}>
          <button className="btn btn-outline" onClick={() => { window.location.hash = '#/'; }}>Volver</button>
        </div>
      </div>
    </div>
  );
}
