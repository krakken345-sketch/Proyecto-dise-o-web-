// vue-app.js
const { createApp } = Vue;

createApp({
  data(){
    return {
      proyectos:[
        { id:1, nombre:'Pokémon Escarlata', descripcion:'Explora la región de Paldea' },
        { id:2, nombre:'Legends: Arceus', descripcion:'Viaja al pasado de Sinnoh' }
      ],
      nuevoProyecto:{ nombre:'', descripcion:'' },
      editarProyecto:{ id:null, nombre:'', descripcion:'' }
    }
  },
  methods:{
    agregarProyecto(){
      if(!this.nuevoProyecto.nombre || !this.nuevoProyecto.descripcion) return alert('Complete los campos');
      this.proyectos.push({ id: Date.now(), nombre:this.nuevoProyecto.nombre, descripcion:this.nuevoProyecto.descripcion });
      this.nuevoProyecto = { nombre:'', descripcion:'' };
    },
    eliminarProyecto(id){
      if(!confirm('Eliminar proyecto?')) return;
      this.proyectos = this.proyectos.filter(p => p.id !== id);
    },
    editar(p){
      this.editarProyecto = Object.assign({}, p);
      const modal = new bootstrap.Modal(document.getElementById('editModal'));
      modal.show();
    },
    guardarCambios(){
      const idx = this.proyectos.findIndex(p => p.id === this.editarProyecto.id);
      if(idx !== -1){
        this.proyectos[idx] = Object.assign({}, this.editarProyecto);
        const modalEl = document.getElementById('editModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
      }
    }
  }
}).mount('#app');
