function iniciarMenu() {
  const boton = document.getElementById('menuBoton');
  const menu = document.getElementById('menu');

  boton.addEventListener('click', function () {
    menu.classList.toggle('abierto');
    boton.classList.toggle('abierto');

    const estaAbierto = menu.classList.contains('abierto');
    boton.setAttribute('aria-expanded', estaAbierto);
  });
}

function iniciarModoOscuro() {
  const boton = document.getElementById('temaBoton');

  if (localStorage.getItem('tema') === 'oscuro') {
    document.body.classList.add('oscuro');
  }

  boton.addEventListener('click', function () {
    document.body.classList.toggle('oscuro');

    if (document.body.classList.contains('oscuro')) {
      localStorage.setItem('tema', 'oscuro');
    } else {
      localStorage.setItem('tema', 'claro');
    }
  });
}

function iniciarFiltro() {
  const botones = document.querySelectorAll('.filtro-boton');
  const tarjetas = document.querySelectorAll('.servicio-card');

  botones.forEach(function (boton) {
    boton.addEventListener('click', function () {
      const categoria = boton.dataset.categoria;

      botones.forEach(function (b) {
        b.classList.remove('activo');
      });
      boton.classList.add('activo');

      tarjetas.forEach(function (tarjeta) {
        if (categoria === 'todos' || tarjeta.dataset.categoria === categoria) {
          tarjeta.classList.remove('oculto');
        } else {
          tarjeta.classList.add('oculto');
        }
      });
    });
  });
}

function iniciarModal() {
  const modal = document.getElementById('modal');
  if (!modal) return;

  const tarjetas = document.querySelectorAll('.servicio-card');

  tarjetas.forEach(function (tarjeta) {
    const botonDetalle = tarjeta.querySelector('.servicio-boton');

    botonDetalle.addEventListener('click', function () {
      const imagen = tarjeta.querySelector('img');

      document.getElementById('modalImagen').src = imagen.src;
      document.getElementById('modalImagen').alt = imagen.alt;
      document.getElementById('modalCategoria').textContent = tarjeta.querySelector('.servicio-categoria').textContent;
      document.getElementById('modalTitulo').textContent = tarjeta.querySelector('h3').textContent;
      document.getElementById('modalTexto').textContent = tarjeta.querySelector('.servicio-detalle').textContent;

      modal.classList.add('abierto');
    });
  });

  function cerrarModal() {
    modal.classList.remove('abierto');
  }

  document.getElementById('modalCerrar').addEventListener('click', cerrarModal);

  modal.addEventListener('click', function (evento) {
    if (evento.target === modal) {
      cerrarModal();
    }
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      cerrarModal();
    }
  });
}

const CLOUDINARY = 'https://res.cloudinary.com/dupf3p2v5/image/upload/';
const FOTOS_POR_CARGA = 12;

const fotos = [
  'v1785880861/07_PORTFOLIO_dpzhrv.jpg',
  'v1785880859/05_PORTFOLIO_pgi0mr.jpg',
  'v1785880859/04_PORTFOLIO_r66qiz.jpg',
  'v1785880857/48_PORTFOLIO_sbmknp.jpg',
  'v1785880857/03_PORTFOLIO_y5lfzw.jpg',
  'v1785880857/01_PORTFOLIO_cifnjy.jpg',
  'v1785880857/02_PORTFOLIO_dsr4ub.jpg',
  'v1785880856/47_PORTFOLIO_a0otjv.jpg',
  'v1785880856/45_PORTFOLIO_qshzdx.jpg',
  'v1785880856/44_PORTFOLIO_m1g7j2.jpg',
  'v1785880855/42_PORTFOLIO_ydbrzu.jpg',
  'v1785880854/38_PORTFOLIO_wqgqkq.jpg',
  'v1785880855/43_PORTFOLIO_tlrrxq.jpg',
  'v1785880855/41_PORTFOLIO_a3umns.jpg',
  'v1785880854/39_PORTFOLIO_brvof3.jpg',
  'v1785880855/40_PORTFOLIO_tzemqt.jpg',
  'v1785880853/34_PORTFOLIO_ojqywe.jpg',
  'v1785880851/37_PORTFOLIO_zundzl.jpg',
  'v1785880848/33_PORTFOLIO_be27rq.jpg',
  'v1785880849/36_PORTFOLIO_n197pw.jpg',
  'v1785880848/35_PORTFOLIO_jgblw8.jpg',
  'v1785880848/32_PORTFOLIO_hvz97v.jpg',
  'v1785880846/31_PORTFOLIO_mqxqhe.jpg',
  'v1785880845/30_PORTFOLIO_znjv6y.jpg',
  'v1785880844/29_PORTFOLIO_cr9d6q.jpg',
  'v1785880843/28_PORTFOLIO_liofrv.jpg',
  'v1785880843/27_PORTFOLIO_akkx2j.jpg',
  'v1785880842/26_PORTFOLIO_xf90xe.jpg',
  'v1785880842/25_PORTFOLIO_xcimoe.jpg',
  'v1785880841/24_PORTFOLIO_wo5tx8.jpg',
  'v1785880841/23_PORTFOLIO_ubocnt.jpg',
  'v1785880840/22_PORTFOLIO_ld4f1u.jpg',
  'v1785880839/21_PORTFOLIO_qmkfe6.jpg',
  'v1785880839/20_PORTFOLIO_oivipe.jpg',
  'v1785880838/19_PORTFOLIO_hjr90i.jpg',
  'v1785880837/17_PORTFOLIO_fnzag9.jpg',
  'v1785880835/15_PORTFOLIO_jqnjqe.jpg',
  'v1785880835/12_PORTFOLIO_cdhcb4.jpg',
  'v1785880835/13_PORTFOLIO_myll8z.jpg',
  'v1785880835/14_PORTFOLIO_gyx5uj.jpg',
  'v1785880834/10_PORTFOLIO_lqrx92.jpg',
  'v1785880833/11_PORTFOLIO_jot0md.jpg',
  'v1785880833/09_PORTFOLIO_wef4od.jpg',
  'v1785880832/08_PORTFOLIO_oxttnc.jpg'
];

function urlFoto(archivo, ancho) {
  return CLOUDINARY + 'f_auto,q_auto,w_' + ancho + '/' + archivo;
}

function iniciarGaleria() {
  const galeria = document.getElementById('galeria');
  if (!galeria) return;

  const botonVerMas = document.getElementById('botonVerMas');
  const contador = document.getElementById('galeriaContador');

  const visor = document.getElementById('visor');
  const visorImagen = document.getElementById('visorImagen');
  const visorContador = document.getElementById('visorContador');

  let cantidadMostrada = 0;
  let fotoActual = 0;

  function mostrarMasFotos() {
    let limite = cantidadMostrada + FOTOS_POR_CARGA;
    if (limite > fotos.length) {
      limite = fotos.length;
    }

    for (let i = cantidadMostrada; i < limite; i++) {
      const imagen = document.createElement('img');
      imagen.src = urlFoto(fotos[i], 600);
      imagen.alt = 'Fotografía de casamiento ' + (i + 1);
      imagen.loading = 'lazy';
      imagen.width = 600;
      imagen.height = 800;

      imagen.addEventListener('click', function () {
        abrirVisor(i);
      });

      galeria.appendChild(imagen);
    }

    cantidadMostrada = limite;
    contador.textContent = 'Mostrando ' + cantidadMostrada + ' de ' + fotos.length + ' fotos';

    if (cantidadMostrada === fotos.length) {
      botonVerMas.style.display = 'none';
    }
  }

  function mostrarFotoEnVisor() {
    visorImagen.src = urlFoto(fotos[fotoActual], 1600);
    visorImagen.alt = 'Fotografía de casamiento ' + (fotoActual + 1);
    visorContador.textContent = (fotoActual + 1) + ' / ' + cantidadMostrada;
  }

  function abrirVisor(indice) {
    fotoActual = indice;
    mostrarFotoEnVisor();
    visor.classList.add('abierto');
  }

  function cerrarVisor() {
    visor.classList.remove('abierto');
  }

  function fotoSiguiente() {
    fotoActual = fotoActual + 1;
    if (fotoActual >= cantidadMostrada) {
      fotoActual = 0;
    }
    mostrarFotoEnVisor();
  }

  function fotoAnterior() {
    fotoActual = fotoActual - 1;
    if (fotoActual < 0) {
      fotoActual = cantidadMostrada - 1;
    }
    mostrarFotoEnVisor();
  }

  botonVerMas.addEventListener('click', mostrarMasFotos);
  document.getElementById('visorCerrar').addEventListener('click', cerrarVisor);
  document.getElementById('visorSiguiente').addEventListener('click', fotoSiguiente);
  document.getElementById('visorAnterior').addEventListener('click', fotoAnterior);

  visor.addEventListener('click', function (evento) {
    if (evento.target === visor) {
      cerrarVisor();
    }
  });

  document.addEventListener('keydown', function (evento) {
    if (!visor.classList.contains('abierto')) return;

    if (evento.key === 'Escape') cerrarVisor();
    if (evento.key === 'ArrowRight') fotoSiguiente();
    if (evento.key === 'ArrowLeft') fotoAnterior();
  });

  mostrarMasFotos();
}

function iniciarAcordeon() {
  const titulos = document.querySelectorAll('.acordeon-titulo');

  titulos.forEach(function (titulo) {
    titulo.addEventListener('click', function () {
      const item = titulo.parentElement;
      item.classList.toggle('abierto');

      const estaAbierto = item.classList.contains('abierto');
      titulo.setAttribute('aria-expanded', estaAbierto);
    });
  });
}

function validarCampo(campo) {
  const valor = campo.value.trim();
  let error = '';

  if (campo.id === 'nombre' && valor.length < 3) {
    error = 'Ingresá tu nombre (mínimo 3 letras).';
  }

  if (campo.id === 'email') {
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoEmail.test(valor)) {
      error = 'Ingresá un email válido, por ejemplo nombre@ejemplo.com.';
    }
  }

  if (campo.id === 'asunto' && valor === '') {
    error = 'Elegí un asunto.';
  }

  if (campo.id === 'mensaje' && valor.length < 10) {
    error = 'Contame un poco más (mínimo 10 caracteres).';
  }

  document.getElementById('error-' + campo.id).textContent = error;

  if (error === '') {
    campo.classList.add('valido');
    campo.classList.remove('invalido');
    return true;
  } else {
    campo.classList.add('invalido');
    campo.classList.remove('valido');
    return false;
  }
}

function iniciarFormulario() {
  const formulario = document.getElementById('formContacto');
  if (!formulario) return;

  const campos = formulario.querySelectorAll('.validar');
  const mensaje = document.getElementById('formMensaje');

  campos.forEach(function (campo) {
    campo.addEventListener('input', function () {
      validarCampo(campo);
    });
  });

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    let todoValido = true;
    campos.forEach(function (campo) {
      if (!validarCampo(campo)) {
        todoValido = false;
      }
    });

    if (todoValido) {
      mensaje.textContent = '¡Gracias por tu consulta! Te voy a responder a la brevedad.';
      mensaje.className = 'form-mensaje exito';
      formulario.reset();
      campos.forEach(function (campo) {
        campo.classList.remove('valido');
      });
    } else {
      mensaje.textContent = 'Revisá los campos marcados en rojo antes de enviar.';
      mensaje.className = 'form-mensaje error';
    }
  });
}

iniciarMenu();
iniciarModoOscuro();
iniciarFiltro();
iniciarModal();
iniciarGaleria();
iniciarAcordeon();
iniciarFormulario();
