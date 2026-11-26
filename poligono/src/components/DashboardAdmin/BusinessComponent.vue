<template>
  <div class="layout-wrapper">

    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <header class="admin-header">
      <EncabezadoAdmin />
    </header>

    <main class="page-content">
      
      <h1 class="page-title">Mi Negocio - Configuraciones</h1>

      <div class="card-container">
        <div class="tabs-nav">
          <button
            class="tab-button"
            :class="{ active: activeTab === 'general' }"
            @click="activeTab = 'general'"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="1em" height="1em" fill="currentColor"><path d="M36.8 192H603.2c20.3 0 36.8-16.5 36.8-36.8c0-7.3-2.2-14.4-6.2-20.4L558.2 21.4C549.3 8 534.4 0 518.3 0H121.7c-16 0-31 8-39.9 21.4L6.2 134.7c-4 6.1-6.2 13.2-6.2 20.4C0 175.5 16.5 192 36.8 192zM64 224V384c0 35.3 28.7 64 64 64H224V416c0-17.7 14.3-32 32-32s32 14.3 32 32v32H512c35.3 0 64-28.7 64-64V224H64zm224 192a64 64 0 1 0 0-128 64 64 0 1 0 0 128z"/></svg> Información General
          </button>
          <button
            class="tab-button"
            :class="{ active: activeTab === 'fondos' }"
            @click="activeTab = 'fondos'"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor"><path d="M0 96C0 60.7 28.7 32 64 32H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V96zM323.8 202.5c-4.5-6.6-11.9-10.5-19.8-10.5s-15.4 3.9-19.8 10.5l-87 127.6L170.7 297c-4.6-5.7-11.5-9-18.7-9s-14.2 3.3-18.7 9l-64 80c-5.8 7.2-6.9 17.1-2.9 25.4s12.4 13.6 21.6 13.6h96 32H424c8.9 0 17.1-4.9 21.2-12.8s3.6-17.4-1.4-24.7l-120-176zM112 192a48 48 0 1 0 0-96 48 48 0 1 0 0 96z"/></svg> Imágenes de Fondo
          </button>
          <button
            class="tab-button"
            :class="{ active: activeTab === 'contenido' }"
            @click="activeTab = 'contenido'"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor"><path d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.2-14.2c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"/></svg> Contenido del Sitio
          </button>
        </div>

        <div class="tab-content" v-if="activeTab === 'general'">
          <h2 class="section-title">Información General del Negocio</h2>

          <div class="form-grid">
            <div class="left-column">
              <div class="form-group">
                <label>Nombre del Negocio</label>
                <input type="text" v-model="form.nombre" class="form-control" />
              </div>

              <div class="form-group">
                <label>Descripción</label>
                <textarea v-model="form.descripcion" class="form-control" rows="4"></textarea>
              </div>

              <div class="form-group">
                <label>Teléfono de Contacto</label>
                <input type="text" v-model="form.telefono" class="form-control" />
              </div>

              <div class="form-group">
                <label>Email de Contacto</label>
                <input type="email" v-model="form.email" class="form-control" />
              </div>

              <div class="form-group">
                <label>Dirección</label>
                <textarea v-model="form.direccion" class="form-control" rows="3"></textarea>
              </div>
            </div>

            <div class="right-column">
              <div class="image-section">
                <label class="section-label">Logo del Negocio</label>
                <p class="sub-label">Logo actual:</p>
                <div class="image-preview-container logo-container">
                  <div class="preview-wrapper">
                    <img v-if="logoPreview" :src="logoPreview" alt="Logo actual" class="logo-img" />
                    <div v-else class="placeholder-img">Sin Logo</div>
                  </div>
                  <button v-if="logoPreview" @click="removeImage('logo')" class="remove-link">Eliminar Logo</button>
                </div>
                
                <div class="file-input-wrapper">
                   <input type="file" @change="handleFileUpload('logo', $event)" accept="image/*" class="custom-file-input"/>
                </div>
                <p class="helper-text">Opcional: Logo institucional (máximo 10MB, formatos: JPG, PNG, GIF)</p>
              </div>

              <div class="image-section card-section">
                <label class="section-label">Plantilla de Carnet de la Liga</label>
                <p class="sub-label">Plantilla actual:</p>
                <div class="image-preview-container">
                   <div class="preview-wrapper">
                      <img v-if="cardPreview" :src="cardPreview" alt="Plantilla actual" class="card-img" />
                      <div v-else class="placeholder-img">Sin Plantilla</div>
                   </div>
                  <button v-if="cardPreview" @click="removeImage('card')" class="remove-link">Eliminar Plantilla</button>
                </div>
                
                <div class="file-input-wrapper">
                  <input type="file" @change="handleFileUpload('card', $event)" accept="image/*" class="custom-file-input"/>
                </div>
                <p class="helper-text">Plantilla para carnets de la liga (máximo 10MB, formatos: JPG, PNG, GIF)</p>
                <p class="helper-text small">Esta será la plantilla base para todos los carnets de la liga</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="tab-content" v-else-if="activeTab === 'fondos'">
          <h2 class="section-title">Imágenes de Fondo del Sitio Web</h2>
          <p class="section-description">
            Personaliza la apariencia visual de tu sitio web configurando las imágenes de fondo de las diferentes secciones.
          </p>

          <div class="backgrounds-grid">
            
            <div class="upload-card">
              <div class="card-header-row">
                <div class="icon-circle blue-theme">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="1em" height="1em" fill="currentColor">
                    <path d="M575.8 255.4c0 18-15.6 31.9-38.4 31.9H448v160c0 17.7-14.3 32-32 32h-64c-17.7 0-32-14.3-32-32V320h-64v128c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V287.4H38.4C15.6 287.4 0 273.4 0 255.4s15.6-31.9 38.4-31.9L288 32l250.4 223.5c22.8 17.7 38.4 31.9 38.4 31.9z"/>
                  </svg>
                </div>
                <div class="card-titles">
                  <h3>Hero Section</h3>
                  <p>Sección principal del sitio</p>
                </div>
              </div>
              
              <div class="upload-action">
                <input 
                  type="file" 
                  id="hero-input" 
                  class="hidden-file-input"
                  @change="handleFileUpload('hero', $event)"
                />
                <label for="hero-input" class="file-label file-label-button text-blue">
                  Seleccionar archivo
                </label>
                <span class="file-status">{{ files.hero ? files.hero.name : 'Sin archivos seleccionados' }}</span>
              </div>
              
              <p class="card-description">
                Se muestra como respaldo del video en la sección principal
              </p>
            </div>

            <div class="upload-card">
              <div class="card-header-row">
                <div class="icon-circle orange-theme">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                    <path d="M480 128c17.7 0 32 14.3 32 32v192c0 17.7-14.3 32-32 32s-32-14.3-32-32V160c0-17.7 14.3-32 32-32zM320 96c-35.3 0-64 28.7-64 64v192c0 35.3 28.7 64 64 64h32l96 96V0l-96 96h-32zM96 192H64c-35.3 0-64 28.7-64 64s28.7 64 64 64h32v-128z"/>
                  </svg>
                </div>
                <div class="card-titles">
                  <h3>CTA Final</h3>
                  <p>Sección de llamada a la acción</p>
                </div>
              </div>

              <div class="upload-action">
                <input 
                  type="file" 
                  id="cta-input" 
                  class="hidden-file-input"
                  @change="handleFileUpload('cta', $event)"
                />
                <label for="cta-input" class="file-label file-label-button text-orange">
                  Seleccionar archivo
                </label>
                <span class="file-status">{{ files.cta ? files.cta.name : 'Sin archivos seleccionados' }}</span>
              </div>

              <p class="card-description">
                Se muestra en la sección de llamada a la acción final
              </p>
            </div>
          </div>

          <div class="recommendations-box">
              <div class="rec-header">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                    <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-9.7 0-17.5-7.8-17.5-17.5s7.8-17.5 17.5-17.5h56c9.7 0 17.5 7.8 17.5 17.5V352h16c9.7 0 17.5 7.8 17.5 17.5s-7.8 17.5-17.5 17.5H216c-9.7 0-17.5-7.8-17.5-17.5s7.8-17.5 17.5-17.5zm24-168a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/>
                </svg>
                <h4>Recomendaciones para imágenes de fondo</h4>
              </div>
              <ul>
                <li><strong>Resolución recomendada:</strong> Mínimo 1920x1080px para mejor calidad</li>
                <li><strong>Formato:</strong> JPG o PNG (PNG para imágenes con transparencia)</li>
                <li><strong>Tamaño máximo:</strong> 10MB por archivo</li>
                <li><strong>Optimización:</strong> Comprime las imágenes antes de subirlas para mejor rendimiento</li>
                <li><strong>Contraste:</strong> Asegúrate de que el texto sea legible sobre la imagen</li>
              </ul>
          </div>
        </div>

        <div class="tab-content content-tab" v-else-if="activeTab === 'contenido'">
          <h2 class="section-title">Contenido del Sitio Web</h2>
          <p class="section-description">
            Personaliza los títulos y descripciones de las diferentes secciones de tu sitio web.
          </p>

          <div class="content-box blue-theme">
            <div class="box-header">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="1em" height="1em" fill="currentColor">
                <path d="M575.8 255.4c0 18-15.6 31.9-38.4 31.9H448v160c0 17.7-14.3 32-32 32h-64c-17.7 0-32-14.3-32-32V320h-64v128c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V287.4H38.4C15.6 287.4 0 273.4 0 255.4s15.6-31.9 38.4-31.9L288 32l250.4 223.5c22.8 17.7 38.4 31.9 38.4 31.9z"/>
              </svg>
              <div>
                <h4>Sección Principal (Hero)</h4>
                <p>Título y descripción de la sección principal</p>
              </div>
            </div>
            <div class="input-row-group">
              <div class="form-group half-width">
                <label>Título Principal</label>
                <input type="text" v-model="content.hero.titulo" class="form-control" />
              </div>
              <div class="form-group half-width">
                <label>Subtítulo</label>
                <input type="text" v-model="content.hero.subtitulo" class="form-control" />
              </div>
            </div>
            <div class="form-group">
              <label>Descripción</label>
              <textarea v-model="content.hero.descripcion" class="form-control" rows="3"></textarea>
            </div>
          </div>

          <div class="content-box purple-theme">
            <div class="box-header">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                <path d="M224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V64H96c-17.7 0-32 14.3-32 32v64H32c-17.7 0-32 14.3-32 32v64c0 17.7 14.3 32 32 32h32v64c0 17.7 14.3 32 32 32h64v32c0 17.7 14.3 32 32 32s32-14.3 32-32V416h64c17.7 0 32-14.3 32-32V320h32c17.7 0 32-14.3 32-32v-64c0-17.7-14.3-32-32-32h-32V96c0-17.7-14.3-32-32-32H224V32zm32 144c-35.3 0-64 28.7-64 64s28.7 64 64 64s64-28.7 64-64s-28.7-64-64-64z"/>
              </svg>
              <div>
                <h4>Sección de Servicios</h4>
                <p>Título y descripción de la sección de servicios</p>
              </div>
            </div>
            <div class="input-row-group">
              <div class="form-group half-width">
                <label>Título de Servicios</label>
                <input type="text" v-model="content.servicios.titulo" class="form-control" />
              </div>
              <div class="form-group half-width">
                <label>Subtítulo de Servicios</label>
                <input type="text" v-model="content.servicios.subtitulo" class="form-control" />
              </div>
            </div>
          </div>

          <div class="content-item service-item">
            <div class="item-header light-blue">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/>
              </svg>
              <h4>Servicio 1</h4>
              <p>Primer servicio destacado</p>
            </div>
            <div class="item-body">
              <div class="input-row-group">
                <div class="form-group half-width">
                  <label>Título del Servicio 1</label>
                  <input type="text" v-model="content.servicio1.titulo" class="form-control" />
                </div>
                <div class="form-group half-width">
                  <label>Descripción del Servicio 1</label>
                  <textarea v-model="content.servicio1.descripcion" class="form-control" rows="2"></textarea>
                </div>
              </div>
              <div class="form-group image-group">
                <label>Imagen del Servicio 1</label>
                <div class="upload-action">
                  <input 
                    type="file" 
                    id="servicio1-input" 
                    class="hidden-file-input"
                    @change="handleFileUpload('servicio1', $event)"
                  />
                  <label for="servicio1-input" class="file-label file-label-button text-blue">
                    Seleccionar archivo
                  </label>
                  <span class="file-status">{{ files.servicio1 ? files.servicio1.name : 'Sin archivos seleccionados' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="content-item service-item">
            <div class="item-header light-green">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="1em" height="1em" fill="currentColor">
                <path d="M320 0a256 256 0 1 0 256 256A256 256 0 1 0 320 0zM320 400c-70.7 0-128-57.3-128-128s57.3-128 128-128s128 57.3 128 128s-57.3 128-128 128zM424 256a16 16 0 1 1 -32 0 16 16 0 1 1 32 0z"/>
              </svg>
              <h4>Servicio 2</h4>
              <p>Segundo servicio destacado</p>
            </div>
            <div class="item-body">
              <div class="input-row-group">
                <div class="form-group half-width">
                  <label>Título del Servicio 2</label>
                  <input type="text" v-model="content.servicio2.titulo" class="form-control" />
                </div>
                <div class="form-group half-width">
                  <label>Descripción del Servicio 2</label>
                  <textarea v-model="content.servicio2.descripcion" class="form-control" rows="2"></textarea>
                </div>
              </div>
              <div class="form-group image-group">
                <label>Imagen del Servicio 2</label>
                <div class="upload-action">
                  <input 
                    type="file" 
                    id="servicio2-input" 
                    class="hidden-file-input"
                    @change="handleFileUpload('servicio2', $event)"
                  />
                   <label for="servicio2-input" class="file-label file-label-button text-green">
                    Seleccionar archivo
                  </label>
                  <span class="file-status">{{ files.servicio2 ? files.servicio2.name : 'Sin archivos seleccionados' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="content-item service-item">
            <div class="item-header light-orange">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                <path d="M511.9 288c-.9 17.6-13.8 32-30.4 32h-80.6c-4.4 0-8.6-1.5-12-4.2c-3.5-2.8-5.7-7-5.9-11.4l-2.4-44.5c-2-36.8-31.5-66.2-68.3-68.3L160 160V128c0-17.7 14.3-32 32-32H384c17.7 0 32 14.3 32 32v32H192c-17.7 0-32 14.3-32 32v128c0 17.7 14.3 32 32 32h96c17.7 0 32-14.3 32-32v-64h128c17.7 0 32-14.3 32-32s-14.3-32-32-32H288v64H192v-64H64c-17.7 0-32 14.3-32 32v128c0 17.7 14.3 32 32 32h64V448c0 17.7 14.3 32 32 32h128c17.7 0 32-14.3 32-32V384h64c17.7 0 32-14.3 32-32s-14.3-32-32-32h-64v-64h64c17.7 0 32-14.3 32-32s-14.3-32-32-32H352V192h128c17.7 0 32-14.3 32-32s-14.3-32-32-32H352V96c0-17.7-14.3-32-32-32H192c-17.7 0-32 14.3-32 32v32H32c-17.7 0-32 14.3-32 32v128z"/>
              </svg>
              <h4>Servicio 3</h4>
              <p>Tercer servicio destacado</p>
            </div>
            <div class="item-body">
              <div class="input-row-group">
                <div class="form-group half-width">
                  <label>Título del Servicio 3</label>
                  <input type="text" v-model="content.servicio3.titulo" class="form-control" />
                </div>
                <div class="form-group half-width">
                  <label>Descripción del Servicio 3</label>
                  <textarea v-model="content.servicio3.descripcion" class="form-control" rows="2"></textarea>
                </div>
              </div>
              <div class="form-group image-group">
                <label>Imagen del Servicio 3</label>
                <div class="upload-action">
                  <input 
                    type="file" 
                    id="servicio3-input" 
                    class="hidden-file-input"
                    @change="handleFileUpload('servicio3', $event)"
                  />
                  <label for="servicio3-input" class="file-label file-label-button text-orange">
                    Seleccionar archivo
                  </label>
                  <span class="file-status">{{ files.servicio3 ? files.servicio3.name : 'Sin archivos seleccionados' }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="content-box yellow-theme mt-40">
            <div class="box-header">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="1em" height="1em" fill="currentColor">
                <path d="M640 192V64H0v128h640zM0 256v192h640V256H0zm448 96c0 17.7 14.3 32 32 32h32c17.7 0 32-14.3 32-32s-14.3-32-32-32h-32c-17.7 0-32 14.3-32 32z"/>
              </svg>
              <div>
                <h4>Sección de Tarifas</h4>
                <p>Contenido de la sección de tarifas y precios</p>
              </div>
            </div>
            <div class="input-row-group">
              <div class="form-group half-width">
                <label>Título de la Sección de Tarifas</label>
                <input type="text" v-model="content.tarifas.titulo" class="form-control" />
              </div>
              <div class="form-group half-width">
                <label>Subtítulo de la Sección de Tarifas</label>
                <input type="text" v-model="content.tarifas.subtitulo" class="form-control" />
              </div>
            </div>
            
            <div class="content-item price-item light-blue-item">
                <div class="item-header-row">
                    <div class="icon-indicator light-blue">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>
                    </div>
                    <h5>Tarifa 1</h5>
                </div>
                <div class="input-row-group triple-width">
                    <div class="form-group one-third">
                        <label>Título</label>
                        <input type="text" v-model="content.tarifa1.titulo" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Precio</label>
                        <input type="text" v-model="content.tarifa1.precio" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Características (separadas por |)</label>
                        <textarea v-model="content.tarifa1.caracteristicas" class="form-control" rows="1"></textarea>
                    </div>
                </div>
            </div>

            <div class="content-item price-item light-green-item">
                <div class="item-header-row">
                    <div class="icon-indicator light-green">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="1em" height="1em" fill="currentColor">
                          <path d="M96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM0 482.3C0 384.8 79.1 304 176 304h144c102.6 0 186.1 84.1 191.9 184.3c-23.7 18-51.4 30.7-82.6 30.7H83.8c-29.3 0-56.1-10.7-77.9-28.9C3.9 494 0 488.4 0 482.3zM544 128a96 96 0 1 1 0 192 96 96 0 1 1 0-192zM480 432c-34.9 0-67.6-13.8-93.5-38.3c-2.3-2.1-4.7-3.9-7.2-5.4l-48.4 48.4c-4.5 4.5-10.6 6.7-16.7 6.7s-12.2-2.2-16.7-6.7L254.1 432H64c-35.3 0-64-28.7-64-64V336c0-35.3 28.7-64 64-64h96c35.3 0 64-28.7 64-64s-28.7-64-64-64H64V64h320V240c0 35.3 28.7 64 64 64s64-28.7 64-64V64h64c35.3 0 64 28.7 64 64v208c0 35.3-28.7 64-64 64H480z"/>
                        </svg>
                    </div>
                    <h5>Tarifa 2</h5>
                </div>
                <div class="input-row-group triple-width">
                    <div class="form-group one-third">
                        <label>Título</label>
                        <input type="text" v-model="content.tarifa2.titulo" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Precio</label>
                        <input type="text" v-model="content.tarifa2.precio" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Características (separadas por |)</label>
                        <textarea v-model="content.tarifa2.caracteristicas" class="form-control" rows="1"></textarea>
                    </div>
                </div>
            </div>

            <div class="content-item price-item light-orange-item">
                <div class="item-header-row">
                    <div class="icon-indicator light-orange">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                          <path d="M128 320c-17.7 0-32 14.3-32 32v128c0 17.7 14.3 32 32 32s32-14.3 32-32V352c0-17.7-14.3-32-32-32zm160-96c-17.7 0-32 14.3-32 32v192c0 17.7 14.3 32 32 32s32-14.3 32-32V256c0-17.7-14.3-32-32-32zm160-96c-17.7 0-32 14.3-32 32v288c0 17.7 14.3 32 32 32s32-14.3 32-32V160c0-17.7-14.3-32-32-32zm-416-32C37.3 32 0 69.3 0 114.3c0 13.5 3.8 26.3 10.5 37.8L28.1 179.8l20.4-30.6c3.1-4.7 6.4-9 9.8-12.8L120 32zm256 0h32v80c0 17.7 14.3 32 32 32s32-14.3 32-32V32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H448v80c0 17.7-14.3 32-32 32s-32-14.3-32-32V64H320c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/>
                        </svg>
                    </div>
                    <h5>Tarifa 3</h5>
                </div>
                <div class="input-row-group triple-width">
                    <div class="form-group one-third">
                        <label>Título</label>
                        <input type="text" v-model="content.tarifa3.titulo" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Precio</label>
                        <input type="text" v-model="content.tarifa3.precio" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Características (separadas por |)</label>
                        <textarea v-model="content.tarifa3.caracteristicas" class="form-control" rows="1"></textarea>
                    </div>
                </div>
            </div>

            <div class="content-item price-item light-purple-item">
                <div class="item-header-row">
                    <div class="icon-indicator light-purple">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                          <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"/>
                        </svg>
                    </div>
                    <h5>Tarifa 4</h5>
                </div>
                <div class="input-row-group triple-width">
                    <div class="form-group one-third">
                        <label>Título</label>
                        <input type="text" v-model="content.tarifa4.titulo" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Precio</label>
                        <input type="text" v-model="content.tarifa4.precio" class="form-control" />
                    </div>
                    <div class="form-group one-third">
                        <label>Características (separadas por |)</label>
                        <textarea v-model="content.tarifa4.caracteristicas" class="form-control" rows="1"></textarea>
                    </div>
                </div>
            </div>
          </div>
          
          <div class="content-box green-theme">
            <div class="box-header">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width="1em" height="1em" fill="currentColor">
                <path d="M0 64C0 28.7 28.7 0 64 0H224V128c0 17.7 14.3 32 32 32H384V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64zm384 64h-96V32L384 128z"/>
              </svg>
              <div>
                <h4>Sección de Requisitos</h4>
                <p>Título y descripción de requisitos para afiliación</p>
              </div>
            </div>
            <div class="input-row-group">
              <div class="form-group half-width">
                <label>Título de Requisitos</label>
                <input type="text" v-model="content.requisitos.titulo" class="form-control" />
              </div>
              <div class="form-group half-width">
                <label>Subtítulo de Requisitos</label>
                <input type="text" v-model="content.requisitos.subtitulo" class="form-control" />
              </div>
            </div>
          </div>

          <div class="content-box orange-theme">
            <div class="box-header">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor">
                <path d="M480 128c17.7 0 32 14.3 32 32v192c0 17.7-14.3 32-32 32s-32-14.3-32-32V160c0-17.7 14.3-32 32-32zM320 96c-35.3 0-64 28.7-64 64v192c0 35.3 28.7 64 64 64h32l96 96V0l-96 96h-32zM96 192H64c-35.3 0-64 28.7-64 64s28.7 64 64 64h32v-128z"/>
              </svg>
              <div>
                <h4>Sección de Llamada a la Acción</h4>
                <p>Título y descripción de la sección final</p>
              </div>
            </div>
            <div class="input-row-group">
              <div class="form-group half-width">
                <label>Título del CTA</label>
                <input type="text" v-model="content.cta.titulo" class="form-control" />
              </div>
              <div class="form-group half-width">
                <label>Subtítulo del CTA</label>
                <input type="text" v-model="content.cta.subtitulo" class="form-control" />
              </div>
            </div>
          </div>
        </div>

        <div class="form-footer">
          <button class="btn-save" @click="saveSettings">
            <i class="fas fa-save"></i> GUARDAR CONFIGURACIONES
          </button>
        </div>
      </div>

      <div class="info-box">
        <h3>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="1em" height="1em" fill="currentColor">
            <path d="M224 0c17.7 0 32 14.3 32 32V48c0 17.7-14.3 32-32 32s-32-14.3-32-32V32c0-17.7 14.3-32 32-32zM128 128c0 17.7 14.3 32 32 32H288c17.7 0 32-14.3 32-32s-14.3-32-32-32H160c-17.7 0-32 14.3-32 32zM64 224c0 17.7 14.3 32 32 32H352c17.7 0 32-14.3 32-32s-14.3-32-32-32H96c-17.7 0-32 14.3-32 32zM0 320c0 17.7 14.3 32 32 32H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H32c-17.7 0-32 14.3-32 32zM48 416c-17.7 0-32 14.3-32 32v16c0 17.7 14.3 32 32 32H400c17.7 0 32-14.3 32-32V448c0-17.7-14.3-32-32-32H48z"/>
          </svg>
           Información sobre las configuraciones
        </h3>
        <ul>
          <li><strong>Información General:</strong> Datos básicos del negocio que aparecen en documentos oficiales</li>
          <li><strong>Imágenes de Fondo:</strong> Personalizan la apariencia visual del sitio web principal</li>
          <li><strong>Contenido del Sitio:</strong> Títulos y descripciones que se muestran en las diferentes secciones</li>
          <li><strong>Tamaño máximo de archivo:</strong> 10MB para imágenes (recomendado: JPG o PNG de alta calidad)</li>
          <li><strong>Cambios en tiempo real:</strong> Las modificaciones se reflejan inmediatamente en el sitio web</li>
        </ul>
      </div>

    </main>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'ConfiguracionesNegocio',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      activeTab: 'general',
      form: {
        nombre: 'Liga de Tiro Magdalena - Polígono Sierra Nevada - Paintball K7',
        descripcion: 'La LIGA DE TIRO DEL MAGDALENA, es un organismo deportivo de derecho privado, constituida como una asociación sin ánimo de lucro, dotada de personería jurídica,...',
        telefono: '3137145823',
        email: 'litimag@hotmail.com',
        direccion: 'KILÓMETRO 7 VÍA A GAIRA - TRONCAL DEL CARIBE'
      },
      logoPreview: 'https://via.placeholder.com/150x150.png?text=LITIMAG',
      cardPreview: 'https://via.placeholder.com/300x180.png?text=Plantilla+Carnet',
      files: {
        logo: null,
        card: null,
        hero: null,
        cta: null,
        servicio1: null,
        servicio2: null,
        servicio3: null,
      },
      toastVisible: false,
      toastMessage: '',
      toastType: 'success',
      // Estructura de contenido para la pestaña "Contenido del Sitio"
      content: {
        hero: {
          titulo: 'Polígono Sierra Nevada',
          subtitulo: 'Campo de Tiro y Paintball',
          descripcion: 'Tu destino para la práctica responsable de tiro y actividades recreativas de paintball en Santa Marta.'
        },
        servicios: {
          titulo: 'Nuestros Servicios',
          subtitulo: 'Descubre nuestra variedad de servicios profesionales'
        },
        servicio1: {
          titulo: 'Alquiler de Canchas',
          descripcion: 'Canchas de tiro equipadas para práctica, capacitación y entrenamiento profesional.',
        },
        servicio2: {
          titulo: 'Cursos y Certificaciones',
          descripcion: 'Instructores certificados para cursos de tiro y certificaciones de manejo de armas.',
        },
        servicio3: {
          titulo: 'Paintball Recreativo',
          descripcion: 'Actividades de paintball con todas las medidas de seguridad necesarias.',
        },
        tarifas: {
          titulo: 'Nuestras Tarifas',
          subtitulo: 'Precios accesibles para todos'
        },
        tarifa1: {
          titulo: 'Entrada Individual',
          precio: '$50.000',
          caracteristicas: 'Acceso completo|Equipamiento básico'
        },
        tarifa2: {
          titulo: 'Grupos Pequeños',
          precio: '$25.000',
          caracteristicas: 'Por persona (1-19)|Descuento grupal'
        },
        tarifa3: {
          titulo: 'Grupos Grandes',
          precio: '$20.000',
          caracteristicas: 'Por persona (20+)|Máximo descuento'
        },
        tarifa4: {
          titulo: 'Certificación',
          precio: '$350.000',
          caracteristicas: 'Manejo completo|Certificado oficial'
        },
        requisitos: {
          titulo: 'Requisitos para Afiliación',
          subtitulo: 'Documentación necesaria para unirse a nuestros clubes'
        },
        cta: {
          titulo: '¿Listo para comenzar tu entrenamiento?',
          subtitulo: 'Únete hoy y obtén una inducción teórico-práctica por solo $15.000.'
        }
      }
    };
  },
  methods: {
    handleFileUpload(type, event) {
      const file = event.target.files[0];
      if (!file) return;
      this.files[type] = file;
      
      const reader = new FileReader();
      reader.onload = (e) => {
        if (type === 'logo') this.logoPreview = e.target.result;
        else if (type === 'card') this.cardPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    },
    removeImage(type) {
      if (type === 'logo') {
        this.logoPreview = null;
        this.files.logo = null;
      } else if (type === 'card') {
        this.cardPreview = null;
        this.files.card = null;
      }
    },
    showToast(message, type = 'success') {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;
      setTimeout(() => {
        this.hideToast();
      }, 3000);
    },
    hideToast() {
      this.toastVisible = false;
    },
    saveSettings() {
      // Lógica de guardado
      this.showToast('Configuraciones guardadas correctamente', 'success');
    }
  }
};
</script>

<style scoped>
/* =========================================
   LAYOUT GENERAL
   ========================================= */
.layout-wrapper {
  min-height: 100vh;
  background-color: #f4f6f9; /* Fondo gris claro de toda la página */
  display: flex;
  flex-direction: column;
}

.admin-header {
  width: 100%;
  background-color: #fff;
}

.page-content {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

.page-title {
  font-size: 20px;
  color: #333;
  margin: 0 0 20px 0;
  font-weight: 700;
}

/* =========================================
   TARJETA BLANCA (FORMULARIO)
   ========================================= */
.card-container {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  overflow: hidden;
  margin-bottom: 30px;
}

/* PESTAÑAS */
.tabs-nav {
  display: flex;
  border-bottom: 1px solid #eaedf2;
  padding: 0 20px;
}

.tab-button {
  padding: 18px 20px;
  background: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  font-weight: 600;
  color: #8898aa;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
}

.tab-button:hover {
  color: #5e72e4;
}

.tab-button.active {
  color: #5e35b1; /* Morado activo */
  border-bottom-color: #5e35b1;
}

/* CONTENIDO INTERNO */
.tab-content {
  padding: 30px;
}

.section-title {
  font-size: 16px;
  color: #333;
  margin-bottom: 25px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* GRID DEL FORMULARIO */
.form-grid {
  display: flex;
  gap: 50px;
}

.left-column {
  flex: 3;
}

.right-column {
  flex: 2;
}

/* INPUTS */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #525f7f;
  font-size: 13px;
}

.form-control {
  width: 100%;
  padding: 10px 15px;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 14px;
  color: #333;
  background-color: #fff;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-control:focus {
  outline: none;
  border-color: #5e35b1;
}

textarea.form-control {
  resize: vertical;
}

/* SECCION IMAGENES */
.image-section {
  margin-bottom: 30px;
}

.card-section {
    margin-top: 40px;
}

.section-label {
  display: block;
  font-weight: 600;
  color: #525f7f;
  margin-bottom: 5px;
  font-size: 13px;
}

.sub-label {
  font-size: 12px;
  color: #8898aa;
  margin-bottom: 10px;
}

.image-preview-container {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 15px;
}

.preview-wrapper {
  padding: 4px;
  border: 1px solid #e9ecef;
  background: #fff;
  border-radius: 4px;
  display: inline-block;
}

.logo-img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 50%; /* Redondo */
}

.card-img {
  width: 180px;
  height: auto;
  border-radius: 4px;
}

.remove-link {
  color: #f5365c;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 13px;
  padding: 0;
  margin-top: 5px;
  font-weight: 600;
}

.file-input-wrapper {
  margin-bottom: 8px;
}

/* Estilo simple para el input file */
.custom-file-input {
  font-size: 13px;
}
.custom-file-input::-webkit-file-upload-button {
  background: #fff;
  border: 1px solid #5e35b1;
  color: #5e35b1;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  margin-right: 10px;
  transition: all 0.2s;
}
.custom-file-input::-webkit-file-upload-button:hover {
  background: #5e35b1;
  color: #fff;
}

.helper-text {
  font-size: 12px;
  color: #8898aa;
  margin: 4px 0;
  line-height: 1.4;
}

/* FOOTER DEL FORMULARIO */
.form-footer {
  padding: 20px 30px;
  background-color: #fff;
  border-top: 1px solid #f4f6f9;
  display: flex;
  justify-content: flex-end;
}

.btn-save {
  background-color: #5e35b1; /* Color principal */
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 5px;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.5px;
  cursor: pointer;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08);
  transition: all 0.15s ease;
}

.btn-save:hover {
  transform: translateY(-1px);
  box-shadow: 0 7px 14px rgba(50, 50, 93, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08);
  background-color: #4a2c8c;
}

/* =========================================
   INFO BOX (AZUL)
   ========================================= */
.info-box {
  background-color: #e8f0fe;
  color: #1a73e8;
  padding: 20px;
  border-radius: 5px;
  border-left: 5px solid #1a73e8; /* Borde izquierdo más grueso */
  font-size: 14px;
}

.info-box h3 {
  margin: 0 0 15px 0;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}
/* Estilo para el SVG dentro del h3 */
.info-box h3 svg {
    margin-right: 4px; /* Ajuste para el ícono SVG */
    width: 18px;
    height: 18px;
}

.info-box ul {
  margin: 0;
  padding-left: 20px;
}

.info-box li {
  margin-bottom: 8px;
  line-height: 1.5;
}

/* =========================================
   ESTILOS ESPECÍFICOS: IMÁGENES DE FONDO 🎨
   ========================================= */

.section-description { 
  font-size: 14px; 
  color: #666; 
  margin-top: -15px; 
  margin-bottom: 30px; 
}

.backgrounds-grid {
  display: grid;
  grid-template-columns: 1fr 1fr; 
  gap: 30px;
  margin-bottom: 30px;
}

.upload-card {
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.02);
}

.card-header-row {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

/* Iconos circulares de las tarjetas */
.icon-circle {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px; /* Controla el tamaño del ícono SVG */
}

/* Estilo para el SVG dentro de .icon-circle */
.icon-circle svg {
    width: 50%;
    height: 50%;
}

.blue-theme { 
  background-color: #e8f0fe; /* Fondo azul claro */
  color: #1a73e8; /* Icono azul */
}
.orange-theme { 
  background-color: #ffece0; /* Fondo naranja claro */
  color: #f57c00; /* Icono naranja */
}

.card-titles h3 { 
  margin: 0; 
  font-size: 15px; 
  font-weight: 700; 
  color: #333; 
}
.card-titles p { 
  margin: 3px 0 0 0; 
  font-size: 13px; 
  color: #888; 
}

/* Estilo para la selección de archivo */
.upload-action {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.hidden-file-input { 
  display: none; 
}

.file-label {
  cursor: pointer;
  font-weight: 700;
  font-size: 14px;
  padding: 8px 0;
  transition: opacity 0.2s;
}

/* ================================================= */
/* ESTILO DE BOTÓN DE ARCHIVO (APLICADO A LABEL) */
/* ================================================= */
.file-label-button {
  padding: 8px 15px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 13px;
  border: 1px solid; /* Borde que tomará el color del texto */
  background-color: #fff;
  transition: all 0.2s ease-in-out;
}
.file-label-button:hover {
  opacity: 1; /* Quitamos la opacidad de hover anterior */
  /* El hover invertirá el color */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Colores de los botones */
.text-blue { 
  color: #1a73e8; /* Texto de botón azul */
  border-color: #1a73e8;
}
.text-orange { 
  color: #f57c00; /* Texto de botón naranja */
  border-color: #f57c00;
}
.text-green { 
  color: #2dce89; /* Texto de botón verde (para servicios) */
  border-color: #2dce89;
}

/* Efecto Hover para los botones */
.text-blue:hover {
  background-color: #1a73e8;
  color: #fff;
}
.text-orange:hover {
  background-color: #f57c00;
  color: #fff;
}
.text-green:hover {
  background-color: #2dce89;
  color: #fff;
}
/* ================================================= */

.file-status {
  font-size: 13px;
  color: #999;
  overflow: hidden; 
  text-overflow: ellipsis; 
  white-space: nowrap;
}

.card-description {
  font-size: 12px;
  color: #999;
  margin: 0;
  border-top: 1px solid #f5f5f5;
  padding-top: 15px;
}

/* CAJA DE RECOMENDACIONES (Específica para esta pestaña) */
.recommendations-box {
  background-color: #f0f7ff;
  border-radius: 8px;
  padding: 20px;
  color: #0d47a1;
  border: 1px solid #d4e3ff;
}

.rec-header { 
  display: flex; 
  align-items: center; 
  gap: 10px; 
  margin-bottom: 15px; 
}
.rec-header h4 { 
  margin: 0; 
  font-size: 15px; 
  font-weight: 700; 
}

.recommendations-box ul { 
  margin: 0; 
  padding-left: 20px; 
}
.recommendations-box li {
  font-size: 13px;
  line-height: 1.8;
  color: #1565c0;
  margin-bottom: 4px;
}

/* =========================================
   ESTILOS ESPECÍFICOS: CONTENIDO DEL SITIO 📝
   ========================================= */

.content-tab {
    padding-bottom: 10px; /* Reducir padding abajo para no pegar con footer */
}

.content-box {
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 25px;
    border: 1px solid #e9ecef;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.content-box.yellow-theme {
    background-color: #fffceb;
    border-color: #ffeb3b;
}

.content-box.green-theme {
    background-color: #e6fff1;
    border-color: #2dce89;
}

.content-box.orange-theme {
    background-color: #ffece0;
    border-color: #f57c00;
}

.content-box.purple-theme {
    background-color: #f4efff;
    border-color: #5e35b1;
}

.content-box.blue-theme {
    background-color: #e8f0fe;
    border-color: #1a73e8;
}


.box-header {
    display: flex;
    align-items: center;
    gap: 15px;
    padding-bottom: 15px;
    margin-bottom: 15px;
    border-bottom: 1px solid rgba(0,0,0,0.05);
}

.box-header svg {
    width: 20px;
    height: 20px;
    color: currentColor; /* Usa el color de la caja */
}

.box-header div h4 {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: #333;
}
.box-header div p {
    margin: 2px 0 0 0;
    font-size: 12px;
    color: #888;
}

/* Formato para inputs en línea */
.input-row-group {
    display: flex;
    gap: 20px;
}

.half-width {
    flex: 1;
}

/* Contenido de Servicios y Tarifas (items repetibles) */
.content-item {
    border: 1px solid #f0f0f0;
    border-radius: 6px;
    margin-bottom: 15px;
    overflow: hidden;
    background-color: #fff;
}

.service-item {
    margin-top: 20px;
}

.item-header {
    padding: 15px 20px;
    display: flex;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid #f0f0f0;
}

.item-header h4 {
    font-size: 14px;
    font-weight: 600;
    margin: 0;
    flex-grow: 1;
}
.item-header p {
    font-size: 12px;
    color: #888;
    margin: 0;
}

/* Temas de los items (para color del ícono y fondo suave) */
.item-header.light-blue {
    color: #1a73e8;
    background-color: #e8f0fe;
    border-color: #d4e3ff;
}
.item-header.light-green {
    color: #2dce89;
    background-color: #e6fff1;
    border-color: #c7eedd;
}
.item-header.light-orange {
    color: #f57c00;
    background-color: #ffece0;
    border-color: #ffe0c7;
}

.item-header svg {
    width: 18px;
    height: 18px;
}

.item-body {
    padding: 20px;
}

/* Items de Tarifas */
.price-item {
    margin-top: 15px;
}
.price-item.light-blue-item { border-left: 5px solid #1a73e8; }
.price-item.light-green-item { border-left: 5px solid #2dce89; }
.price-item.light-orange-item { border-left: 5px solid #f57c00; }
.price-item.light-purple-item { border-left: 5px solid #5e35b1; }


.item-header-row {
    display: flex;
    align-items: center;
    padding: 15px 20px;
    background-color: #f9f9f9;
}
.item-header-row h5 {
    font-size: 13px;
    font-weight: 700;
    margin: 0 0 0 10px;
    color: #333;
}

.icon-indicator {
    width: 25px;
    height: 25px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.icon-indicator svg {
    width: 12px;
    height: 12px;
}

/* Colores de los indicadores de tarifas */
.icon-indicator.light-blue { background-color: #d4e3ff; color: #1a73e8; }
.icon-indicator.light-green { background-color: #c7eedd; color: #2dce89; }
.icon-indicator.light-orange { background-color: #ffe0c7; color: #f57c00; }
.icon-indicator.light-purple { background-color: #e3d9f4; color: #5e35b1; }


.input-row-group.triple-width .form-group {
    flex: 1 1 30%; /* 3 elementos por fila */
}

.mt-40 {
    margin-top: 40px;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .form-grid {
    flex-direction: column;
    gap: 30px;
  }
}

@media (max-width: 768px) {
  .backgrounds-grid {
    grid-template-columns: 1fr;
    display: flex;
    flex-direction: column;
  }
  .input-row-group {
    flex-direction: column;
    gap: 0;
  }
  .input-row-group.triple-width .form-group {
    flex: 1 1 100%;
  }
  .form-group.half-width {
    width: 100%;
  }
}

/* =========================================
   TOAST NOTIFICATIONS
   ========================================= */
.toast-container {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  max-width: 400px;
}

.toast-notification {
  background-color: #4caf50;
  color: white;
  padding: 15px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 14px;
  line-height: 1.4;
}

.toast-notification.success {
  background-color: #4caf50;
}

.toast-notification.error {
  background-color: #f44336;
}

.toast-notification.warning {
  background-color: #ff9800;
}

.toast-notification.info {
  background-color: #2196f3;
}

.toast-close {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  margin-left: 15px;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.toast-close:hover {
  opacity: 1;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s ease;
}

.toast-fade-enter-from {
  opacity: 0;
  transform: translateY(100%);
}

.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
</style>