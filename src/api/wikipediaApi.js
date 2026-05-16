/**
 * Valida si un artículo existe y obtiene su resumen
 */
export async function validarArticulo(titulo) {
  try {
    const res = await fetch(`https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titulo)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.type === 'disambiguation' || data.type === 'no-extract') {
        // Podría manejarse diferente, pero por ahora asumimos que no es un buen destino
        return null;
    }
    return {
      titulo: data.title,
      extracto: data.extract
    };
  } catch (error) {
    console.error('Error al validar artículo de Wikipedia:', error);
    return null;
  }
}

/**
 * Obtiene el contenido completo de un artículo
 */
export async function obtenerContenidoArticulo(titulo) {
  try {
    const res = await fetch(`https://es.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(titulo)}&prop=text&format=json&origin=*`);
    if (!res.ok) throw new Error('Error de red');
    const data = await res.json();
    if (data.error) throw new Error(data.error.info);
    
    return procesarHipervinculos(data.parse.text['*'], data.parse.title);
  } catch (error) {
    console.error('Error al obtener contenido:', error);
    throw error;
  }
}

/**
 * Procesa el HTML, limpia elementos innecesarios y reconfigura los enlaces
 */
function procesarHipervinculos(htmlString, tituloBase) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  
  // Elementos a eliminar completamente
  const selectoresAEliminar = [
    'img', 'figure', 'figcaption',
    '.infobox', '.wikitable',
    '.reference', // [1], [2]
    '.geo-default', '.geo-nondefault', '.geo-multi-punct', // coordenadas
    '.navbox', '.sistersitebox',
    '.ambox', // banners
    '.reflist',
    '#See_also', '#References', '#External_links', // Secciones comunes en inglés (fallback)
    '#Véase_también', '#Referencias', '#Bibliografía', '#Enlaces_externos', // Secciones en español (ids de encabezados)
    '.noprint',
    '.mw-editsection'
  ];

  selectoresAEliminar.forEach(selector => {
    doc.querySelectorAll(selector).forEach(el => el.remove());
  });

  // También eliminar las secciones enteras que siguen a los encabezados eliminados
  const encabezadosNoDeseados = ['Véase también', 'Referencias', 'Bibliografía', 'Enlaces externos', 'Notas'];
  doc.querySelectorAll('h2, h3, h4').forEach(h => {
    const titulo = h.textContent.trim().replace(/\[.*?\]/g, ''); // Quita [editar] si quedó
    if (encabezadosNoDeseados.includes(titulo)) {
      // Eliminar el encabezado y todo el contenido hasta el próximo encabezado del mismo nivel
      let sibling = h.nextElementSibling;
      while(sibling && sibling.tagName !== h.tagName) {
        const toDelete = sibling;
        sibling = sibling.nextElementSibling;
        toDelete.remove();
      }
      h.remove();
    }
  });


  // Procesar hipervínculos
  doc.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    
    // Conservar solo links internos de Wikipedia (y evitar especiales como Category:, Help:)
    if (href && href.startsWith('/wiki/') && !href.includes(':')) {
      const titulo = decodeURIComponent(href.replace('/wiki/', ''));
      // No linkear al mismo artículo
      if(titulo === tituloBase) {
         const span = doc.createElement('span');
         span.textContent = link.textContent;
         link.replaceWith(span);
      } else {
        link.setAttribute('data-wiki-titulo', titulo);
        link.setAttribute('href', '#');
        link.className = 'wiki-link'; // reemplaza todas las clases
        link.removeAttribute('title');
      }
    } else {
      // Convertir a texto plano — no navegable
      const span = doc.createElement('span');
      span.textContent = link.textContent;
      link.replaceWith(span);
    }
  });
  
  return {
    html: doc.body.innerHTML,
    titulo: tituloBase
  };
}
